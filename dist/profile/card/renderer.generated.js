// @ts-nocheck
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
    for (var name in all)
        __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames(from))
            if (!__hasOwnProp.call(to, key) && key !== except)
                __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
// If the importer is in node compatibility mode or this is not an ESM
// file that has been converted to a CommonJS file using a Babel-
// compatible transform (i.e. "__esModule" has not been set), then set
// "default" to the CommonJS "module.exports" for node compatibility.
isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target, mod));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
// ../../../node_modules/tslib/tslib.es6.mjs
var tslib_es6_exports = {};
__export(tslib_es6_exports, {
    __addDisposableResource: () => __addDisposableResource,
    __assign: () => __assign,
    __asyncDelegator: () => __asyncDelegator,
    __asyncGenerator: () => __asyncGenerator,
    __asyncValues: () => __asyncValues,
    __await: () => __await,
    __awaiter: () => __awaiter,
    __classPrivateFieldGet: () => __classPrivateFieldGet,
    __classPrivateFieldIn: () => __classPrivateFieldIn,
    __classPrivateFieldSet: () => __classPrivateFieldSet,
    __createBinding: () => __createBinding,
    __decorate: () => __decorate,
    __disposeResources: () => __disposeResources,
    __esDecorate: () => __esDecorate,
    __exportStar: () => __exportStar,
    __extends: () => __extends,
    __generator: () => __generator,
    __importDefault: () => __importDefault,
    __importStar: () => __importStar,
    __makeTemplateObject: () => __makeTemplateObject,
    __metadata: () => __metadata,
    __param: () => __param,
    __propKey: () => __propKey,
    __read: () => __read,
    __rest: () => __rest,
    __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
    __runInitializers: () => __runInitializers,
    __setFunctionName: () => __setFunctionName,
    __spread: () => __spread,
    __spreadArray: () => __spreadArray,
    __spreadArrays: () => __spreadArrays,
    __values: () => __values,
    default: () => tslib_es6_default
});
function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
        throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
        this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __rest(s2, e2) {
    var t3 = {};
    for (var p in s2)
        if (Object.prototype.hasOwnProperty.call(s2, p) && e2.indexOf(p) < 0)
            t3[p] = s2[p];
    if (s2 != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i2 = 0, p = Object.getOwnPropertySymbols(s2); i2 < p.length; i2++) {
            if (e2.indexOf(p[i2]) < 0 && Object.prototype.propertyIsEnumerable.call(s2, p[i2]))
                t3[p[i2]] = s2[p[i2]];
        }
    return t3;
}
function __decorate(decorators, target, key, desc) {
    var c2 = arguments.length, r2 = c2 < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r2 = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i2 = decorators.length - 1; i2 >= 0; i2--)
            if (d = decorators[i2])
                r2 = (c2 < 3 ? d(r2) : c2 > 3 ? d(target, key, r2) : d(target, key)) || r2;
    return c2 > 3 && r2 && Object.defineProperty(target, key, r2), r2;
}
function __param(paramIndex, decorator) {
    return function (target, key) {
        decorator(target, key, paramIndex);
    };
}
function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f3) {
        if (f3 !== void 0 && typeof f3 !== "function")
            throw new TypeError("Function expected");
        return f3;
    }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i2 = decorators.length - 1; i2 >= 0; i2--) {
        var context = {};
        for (var p in contextIn)
            context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access)
            context.access[p] = contextIn.access[p];
        context.addInitializer = function (f3) {
            if (done)
                throw new TypeError("Cannot add initializers after decoration has completed");
            extraInitializers.push(accept(f3 || null));
        };
        var result = (0, decorators[i2])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0)
                continue;
            if (result === null || typeof result !== "object")
                throw new TypeError("Object expected");
            if (_ = accept(result.get))
                descriptor.get = _;
            if (_ = accept(result.set))
                descriptor.set = _;
            if (_ = accept(result.init))
                initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field")
                initializers.unshift(_);
            else
                descriptor[key] = _;
        }
    }
    if (target)
        Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
}
function __runInitializers(thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i2 = 0; i2 < initializers.length; i2++) {
        value = useValue ? initializers[i2].call(thisArg, value) : initializers[i2].call(thisArg);
    }
    return useValue ? value : void 0;
}
function __propKey(x) {
    return typeof x === "symbol" ? x : "".concat(x);
}
function __setFunctionName(f3, name, prefix) {
    if (typeof name === "symbol")
        name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f3, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
}
function __metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function")
        return Reflect.metadata(metadataKey, metadataValue);
}
function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
        return value instanceof P ? value : new P(function (resolve) {
            resolve(value);
        });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) {
            try {
                step2(generator.next(value));
            }
            catch (e2) {
                reject(e2);
            }
        }
        function rejected(value) {
            try {
                step2(generator["throw"](value));
            }
            catch (e2) {
                reject(e2);
            }
        }
        function step2(result) {
            result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step2((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}
function __generator(thisArg, body) {
    var _ = { label: 0, sent: function () {
            if (t3[0] & 1)
                throw t3[1];
            return t3[1];
        }, trys: [], ops: [] }, f3, y2, t3, g2 = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g2.next = verb(0), g2["throw"] = verb(1), g2["return"] = verb(2), typeof Symbol === "function" && (g2[Symbol.iterator] = function () {
        return this;
    }), g2;
    function verb(n2) {
        return function (v) {
            return step2([n2, v]);
        };
    }
    function step2(op) {
        if (f3)
            throw new TypeError("Generator is already executing.");
        while (g2 && (g2 = 0, op[0] && (_ = 0)), _)
            try {
                if (f3 = 1, y2 && (t3 = op[0] & 2 ? y2["return"] : op[0] ? y2["throw"] || ((t3 = y2["return"]) && t3.call(y2), 0) : y2.next) && !(t3 = t3.call(y2, op[1])).done)
                    return t3;
                if (y2 = 0, t3)
                    op = [op[0] & 2, t3.value];
                switch (op[0]) {
                    case 0:
                    case 1:
                        t3 = op;
                        break;
                    case 4:
                        _.label++;
                        return { value: op[1], done: false };
                    case 5:
                        _.label++;
                        y2 = op[1];
                        op = [0];
                        continue;
                    case 7:
                        op = _.ops.pop();
                        _.trys.pop();
                        continue;
                    default:
                        if (!(t3 = _.trys, t3 = t3.length > 0 && t3[t3.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                            _ = 0;
                            continue;
                        }
                        if (op[0] === 3 && (!t3 || op[1] > t3[0] && op[1] < t3[3])) {
                            _.label = op[1];
                            break;
                        }
                        if (op[0] === 6 && _.label < t3[1]) {
                            _.label = t3[1];
                            t3 = op;
                            break;
                        }
                        if (t3 && _.label < t3[2]) {
                            _.label = t3[2];
                            _.ops.push(op);
                            break;
                        }
                        if (t3[2])
                            _.ops.pop();
                        _.trys.pop();
                        continue;
                }
                op = body.call(thisArg, _);
            }
            catch (e2) {
                op = [6, e2];
                y2 = 0;
            }
            finally {
                f3 = t3 = 0;
            }
        if (op[0] & 5)
            throw op[1];
        return { value: op[0] ? op[1] : void 0, done: true };
    }
}
function __exportStar(m3, o2) {
    for (var p in m3)
        if (p !== "default" && !Object.prototype.hasOwnProperty.call(o2, p))
            __createBinding(o2, m3, p);
}
function __values(o2) {
    var s2 = typeof Symbol === "function" && Symbol.iterator, m3 = s2 && o2[s2], i2 = 0;
    if (m3)
        return m3.call(o2);
    if (o2 && typeof o2.length === "number")
        return {
            next: function () {
                if (o2 && i2 >= o2.length)
                    o2 = void 0;
                return { value: o2 && o2[i2++], done: !o2 };
            }
        };
    throw new TypeError(s2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __read(o2, n2) {
    var m3 = typeof Symbol === "function" && o2[Symbol.iterator];
    if (!m3)
        return o2;
    var i2 = m3.call(o2), r2, ar = [], e2;
    try {
        while ((n2 === void 0 || n2-- > 0) && !(r2 = i2.next()).done)
            ar.push(r2.value);
    }
    catch (error) {
        e2 = { error };
    }
    finally {
        try {
            if (r2 && !r2.done && (m3 = i2["return"]))
                m3.call(i2);
        }
        finally {
            if (e2)
                throw e2.error;
        }
    }
    return ar;
}
function __spread() {
    for (var ar = [], i2 = 0; i2 < arguments.length; i2++)
        ar = ar.concat(__read(arguments[i2]));
    return ar;
}
function __spreadArrays() {
    for (var s2 = 0, i2 = 0, il = arguments.length; i2 < il; i2++)
        s2 += arguments[i2].length;
    for (var r2 = Array(s2), k = 0, i2 = 0; i2 < il; i2++)
        for (var a2 = arguments[i2], j = 0, jl = a2.length; j < jl; j++, k++)
            r2[k] = a2[j];
    return r2;
}
function __spreadArray(to, from, pack) {
    if (pack || arguments.length === 2)
        for (var i2 = 0, l2 = from.length, ar; i2 < l2; i2++) {
            if (ar || !(i2 in from)) {
                if (!ar)
                    ar = Array.prototype.slice.call(from, 0, i2);
                ar[i2] = from[i2];
            }
        }
    return to.concat(ar || Array.prototype.slice.call(from));
}
function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
}
function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator)
        throw new TypeError("Symbol.asyncIterator is not defined.");
    var g2 = generator.apply(thisArg, _arguments || []), i2, q = [];
    return i2 = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i2[Symbol.asyncIterator] = function () {
        return this;
    }, i2;
    function awaitReturn(f3) {
        return function (v) {
            return Promise.resolve(v).then(f3, reject);
        };
    }
    function verb(n2, f3) {
        if (g2[n2]) {
            i2[n2] = function (v) {
                return new Promise(function (a2, b) {
                    q.push([n2, v, a2, b]) > 1 || resume(n2, v);
                });
            };
            if (f3)
                i2[n2] = f3(i2[n2]);
        }
    }
    function resume(n2, v) {
        try {
            step2(g2[n2](v));
        }
        catch (e2) {
            settle(q[0][3], e2);
        }
    }
    function step2(r2) {
        r2.value instanceof __await ? Promise.resolve(r2.value.v).then(fulfill, reject) : settle(q[0][2], r2);
    }
    function fulfill(value) {
        resume("next", value);
    }
    function reject(value) {
        resume("throw", value);
    }
    function settle(f3, v) {
        if (f3(v), q.shift(), q.length)
            resume(q[0][0], q[0][1]);
    }
}
function __asyncDelegator(o2) {
    var i2, p;
    return i2 = {}, verb("next"), verb("throw", function (e2) {
        throw e2;
    }), verb("return"), i2[Symbol.iterator] = function () {
        return this;
    }, i2;
    function verb(n2, f3) {
        i2[n2] = o2[n2] ? function (v) {
            return (p = !p) ? { value: __await(o2[n2](v)), done: false } : f3 ? f3(v) : v;
        } : f3;
    }
}
function __asyncValues(o2) {
    if (!Symbol.asyncIterator)
        throw new TypeError("Symbol.asyncIterator is not defined.");
    var m3 = o2[Symbol.asyncIterator], i2;
    return m3 ? m3.call(o2) : (o2 = typeof __values === "function" ? __values(o2) : o2[Symbol.iterator](), i2 = {}, verb("next"), verb("throw"), verb("return"), i2[Symbol.asyncIterator] = function () {
        return this;
    }, i2);
    function verb(n2) {
        i2[n2] = o2[n2] && function (v) {
            return new Promise(function (resolve, reject) {
                v = o2[n2](v), settle(resolve, reject, v.done, v.value);
            });
        };
    }
    function settle(resolve, reject, d, v) {
        Promise.resolve(v).then(function (v2) {
            resolve({ value: v2, done: d });
        }, reject);
    }
}
function __makeTemplateObject(cooked, raw) {
    if (Object.defineProperty) {
        Object.defineProperty(cooked, "raw", { value: raw });
    }
    else {
        cooked.raw = raw;
    }
    return cooked;
}
function __importStar(mod) {
    if (mod && mod.__esModule)
        return mod;
    var result = {};
    if (mod != null) {
        for (var k = ownKeys(mod), i2 = 0; i2 < k.length; i2++)
            if (k[i2] !== "default")
                __createBinding(result, mod, k[i2]);
    }
    __setModuleDefault(result, mod);
    return result;
}
function __importDefault(mod) {
    return mod && mod.__esModule ? mod : { default: mod };
}
function __classPrivateFieldGet(receiver, state, kind, f3) {
    if (kind === "a" && !f3)
        throw new TypeError("Private accessor was defined without a getter");
    if (typeof state === "function" ? receiver !== state || !f3 : !state.has(receiver))
        throw new TypeError("Cannot read private member from an object whose class did not declare it");
    return kind === "m" ? f3 : kind === "a" ? f3.call(receiver) : f3 ? f3.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f3) {
    if (kind === "m")
        throw new TypeError("Private method is not writable");
    if (kind === "a" && !f3)
        throw new TypeError("Private accessor was defined without a setter");
    if (typeof state === "function" ? receiver !== state || !f3 : !state.has(receiver))
        throw new TypeError("Cannot write private member to an object whose class did not declare it");
    return kind === "a" ? f3.call(receiver, value) : f3 ? f3.value = value : state.set(receiver, value), value;
}
function __classPrivateFieldIn(state, receiver) {
    if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function")
        throw new TypeError("Cannot use 'in' operator on non-object");
    return typeof state === "function" ? receiver === state : state.has(receiver);
}
function __addDisposableResource(env, value, async) {
    if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function")
            throw new TypeError("Object expected.");
        var dispose, inner;
        if (async) {
            if (!Symbol.asyncDispose)
                throw new TypeError("Symbol.asyncDispose is not defined.");
            dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
            if (!Symbol.dispose)
                throw new TypeError("Symbol.dispose is not defined.");
            dispose = value[Symbol.dispose];
            if (async)
                inner = dispose;
        }
        if (typeof dispose !== "function")
            throw new TypeError("Object not disposable.");
        if (inner)
            dispose = function () {
                try {
                    inner.call(this);
                }
                catch (e2) {
                    return Promise.reject(e2);
                }
            };
        env.stack.push({ value, dispose, async });
    }
    else if (async) {
        env.stack.push({ async: true });
    }
    return value;
}
function __disposeResources(env) {
    function fail(e2) {
        env.error = env.hasError ? new _SuppressedError(e2, env.error, "An error was suppressed during disposal.") : e2;
        env.hasError = true;
    }
    var r2, s2 = 0;
    function next() {
        while (r2 = env.stack.pop()) {
            try {
                if (!r2.async && s2 === 1)
                    return s2 = 0, env.stack.push(r2), Promise.resolve().then(next);
                if (r2.dispose) {
                    var result = r2.dispose.call(r2.value);
                    if (r2.async)
                        return s2 |= 2, Promise.resolve(result).then(next, function (e2) {
                            fail(e2);
                            return next();
                        });
                }
                else
                    s2 |= 1;
            }
            catch (e2) {
                fail(e2);
            }
        }
        if (s2 === 1)
            return env.hasError ? Promise.reject(env.error) : Promise.resolve();
        if (env.hasError)
            throw env.error;
    }
    return next();
}
function __rewriteRelativeImportExtension(path, preserveJsx) {
    if (typeof path === "string" && /^\.\.?\//.test(path)) {
        return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function (m3, tsx, d, ext, cm) {
            return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m3 : d + ext + "." + cm.toLowerCase() + "js";
        });
    }
    return path;
}
var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
var init_tslib_es6 = __esm({
    "../../../node_modules/tslib/tslib.es6.mjs"() {
        extendStatics = function (d, b) {
            extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function (d2, b2) {
                d2.__proto__ = b2;
            } || function (d2, b2) {
                for (var p in b2)
                    if (Object.prototype.hasOwnProperty.call(b2, p))
                        d2[p] = b2[p];
            };
            return extendStatics(d, b);
        };
        __assign = function () {
            __assign = Object.assign || function __assign2(t3) {
                for (var s2, i2 = 1, n2 = arguments.length; i2 < n2; i2++) {
                    s2 = arguments[i2];
                    for (var p in s2)
                        if (Object.prototype.hasOwnProperty.call(s2, p))
                            t3[p] = s2[p];
                }
                return t3;
            };
            return __assign.apply(this, arguments);
        };
        __createBinding = Object.create ? (function (o2, m3, k, k2) {
            if (k2 === void 0)
                k2 = k;
            var desc = Object.getOwnPropertyDescriptor(m3, k);
            if (!desc || ("get" in desc ? !m3.__esModule : desc.writable || desc.configurable)) {
                desc = { enumerable: true, get: function () {
                        return m3[k];
                    } };
            }
            Object.defineProperty(o2, k2, desc);
        }) : (function (o2, m3, k, k2) {
            if (k2 === void 0)
                k2 = k;
            o2[k2] = m3[k];
        });
        __setModuleDefault = Object.create ? (function (o2, v) {
            Object.defineProperty(o2, "default", { enumerable: true, value: v });
        }) : function (o2, v) {
            o2["default"] = v;
        };
        ownKeys = function (o2) {
            ownKeys = Object.getOwnPropertyNames || function (o3) {
                var ar = [];
                for (var k in o3)
                    if (Object.prototype.hasOwnProperty.call(o3, k))
                        ar[ar.length] = k;
                return ar;
            };
            return ownKeys(o2);
        };
        _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
            var e2 = new Error(message);
            return e2.name = "SuppressedError", e2.error = error, e2.suppressed = suppressed, e2;
        };
        tslib_es6_default = {
            __extends,
            __assign,
            __rest,
            __decorate,
            __param,
            __esDecorate,
            __runInitializers,
            __propKey,
            __setFunctionName,
            __metadata,
            __awaiter,
            __generator,
            __createBinding,
            __exportStar,
            __values,
            __read,
            __spread,
            __spreadArrays,
            __spreadArray,
            __await,
            __asyncGenerator,
            __asyncDelegator,
            __asyncValues,
            __makeTemplateObject,
            __importStar,
            __importDefault,
            __classPrivateFieldGet,
            __classPrivateFieldSet,
            __classPrivateFieldIn,
            __addDisposableResource,
            __disposeResources,
            __rewriteRelativeImportExtension
        };
    }
});
// ../../../node_modules/@formatjs/fast-memoize/index.js
var require_fast_memoize = __commonJS({
    "../../../node_modules/@formatjs/fast-memoize/index.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.strategies = void 0;
        exports.memoize = memoize;
        function memoize(fn, options) {
            var cache = options && options.cache ? options.cache : cacheDefault;
            var serializer = options && options.serializer ? options.serializer : serializerDefault;
            var strategy = options && options.strategy ? options.strategy : strategyDefault;
            return strategy(fn, {
                cache,
                serializer
            });
        }
        function isPrimitive(value) {
            return value == null || typeof value === "number" || typeof value === "boolean";
        }
        function monadic(fn, cache, serializer, arg) {
            var cacheKey = isPrimitive(arg) ? arg : serializer(arg);
            var computedValue = cache.get(cacheKey);
            if (typeof computedValue === "undefined") {
                computedValue = fn.call(this, arg);
                cache.set(cacheKey, computedValue);
            }
            return computedValue;
        }
        function variadic(fn, cache, serializer) {
            var args = Array.prototype.slice.call(arguments, 3);
            var cacheKey = serializer(args);
            var computedValue = cache.get(cacheKey);
            if (typeof computedValue === "undefined") {
                computedValue = fn.apply(this, args);
                cache.set(cacheKey, computedValue);
            }
            return computedValue;
        }
        function assemble(fn, context, strategy, cache, serialize) {
            return strategy.bind(context, fn, cache, serialize);
        }
        function strategyDefault(fn, options) {
            var strategy = fn.length === 1 ? monadic : variadic;
            return assemble(fn, this, strategy, options.cache.create(), options.serializer);
        }
        function strategyVariadic(fn, options) {
            return assemble(fn, this, variadic, options.cache.create(), options.serializer);
        }
        function strategyMonadic(fn, options) {
            return assemble(fn, this, monadic, options.cache.create(), options.serializer);
        }
        var serializerDefault = function () {
            return JSON.stringify(arguments);
        };
        var ObjectWithoutPrototypeCache = (
        /** @class */
        (function () {
            function ObjectWithoutPrototypeCache2() {
                this.cache = /* @__PURE__ */ Object.create(null);
            }
            ObjectWithoutPrototypeCache2.prototype.get = function (key) {
                return this.cache[key];
            };
            ObjectWithoutPrototypeCache2.prototype.set = function (key, value) {
                this.cache[key] = value;
            };
            return ObjectWithoutPrototypeCache2;
        })());
        var cacheDefault = {
            create: function create() {
                return new ObjectWithoutPrototypeCache();
            }
        };
        exports.strategies = {
            variadic: strategyVariadic,
            monadic: strategyMonadic
        };
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/error.js
var require_error = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/error.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.ErrorKind = void 0;
        var ErrorKind;
        (function (ErrorKind2) {
            ErrorKind2[ErrorKind2["EXPECT_ARGUMENT_CLOSING_BRACE"] = 1] = "EXPECT_ARGUMENT_CLOSING_BRACE";
            ErrorKind2[ErrorKind2["EMPTY_ARGUMENT"] = 2] = "EMPTY_ARGUMENT";
            ErrorKind2[ErrorKind2["MALFORMED_ARGUMENT"] = 3] = "MALFORMED_ARGUMENT";
            ErrorKind2[ErrorKind2["EXPECT_ARGUMENT_TYPE"] = 4] = "EXPECT_ARGUMENT_TYPE";
            ErrorKind2[ErrorKind2["INVALID_ARGUMENT_TYPE"] = 5] = "INVALID_ARGUMENT_TYPE";
            ErrorKind2[ErrorKind2["EXPECT_ARGUMENT_STYLE"] = 6] = "EXPECT_ARGUMENT_STYLE";
            ErrorKind2[ErrorKind2["INVALID_NUMBER_SKELETON"] = 7] = "INVALID_NUMBER_SKELETON";
            ErrorKind2[ErrorKind2["INVALID_DATE_TIME_SKELETON"] = 8] = "INVALID_DATE_TIME_SKELETON";
            ErrorKind2[ErrorKind2["EXPECT_NUMBER_SKELETON"] = 9] = "EXPECT_NUMBER_SKELETON";
            ErrorKind2[ErrorKind2["EXPECT_DATE_TIME_SKELETON"] = 10] = "EXPECT_DATE_TIME_SKELETON";
            ErrorKind2[ErrorKind2["UNCLOSED_QUOTE_IN_ARGUMENT_STYLE"] = 11] = "UNCLOSED_QUOTE_IN_ARGUMENT_STYLE";
            ErrorKind2[ErrorKind2["EXPECT_SELECT_ARGUMENT_OPTIONS"] = 12] = "EXPECT_SELECT_ARGUMENT_OPTIONS";
            ErrorKind2[ErrorKind2["EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE"] = 13] = "EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE";
            ErrorKind2[ErrorKind2["INVALID_PLURAL_ARGUMENT_OFFSET_VALUE"] = 14] = "INVALID_PLURAL_ARGUMENT_OFFSET_VALUE";
            ErrorKind2[ErrorKind2["EXPECT_SELECT_ARGUMENT_SELECTOR"] = 15] = "EXPECT_SELECT_ARGUMENT_SELECTOR";
            ErrorKind2[ErrorKind2["EXPECT_PLURAL_ARGUMENT_SELECTOR"] = 16] = "EXPECT_PLURAL_ARGUMENT_SELECTOR";
            ErrorKind2[ErrorKind2["EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT"] = 17] = "EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT";
            ErrorKind2[ErrorKind2["EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT"] = 18] = "EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT";
            ErrorKind2[ErrorKind2["INVALID_PLURAL_ARGUMENT_SELECTOR"] = 19] = "INVALID_PLURAL_ARGUMENT_SELECTOR";
            ErrorKind2[ErrorKind2["DUPLICATE_PLURAL_ARGUMENT_SELECTOR"] = 20] = "DUPLICATE_PLURAL_ARGUMENT_SELECTOR";
            ErrorKind2[ErrorKind2["DUPLICATE_SELECT_ARGUMENT_SELECTOR"] = 21] = "DUPLICATE_SELECT_ARGUMENT_SELECTOR";
            ErrorKind2[ErrorKind2["MISSING_OTHER_CLAUSE"] = 22] = "MISSING_OTHER_CLAUSE";
            ErrorKind2[ErrorKind2["INVALID_TAG"] = 23] = "INVALID_TAG";
            ErrorKind2[ErrorKind2["INVALID_TAG_NAME"] = 25] = "INVALID_TAG_NAME";
            ErrorKind2[ErrorKind2["UNMATCHED_CLOSING_TAG"] = 26] = "UNMATCHED_CLOSING_TAG";
            ErrorKind2[ErrorKind2["UNCLOSED_TAG"] = 27] = "UNCLOSED_TAG";
        })(ErrorKind || (exports.ErrorKind = ErrorKind = {}));
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/types.js
var require_types = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/types.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.SKELETON_TYPE = exports.TYPE = void 0;
        exports.isLiteralElement = isLiteralElement;
        exports.isArgumentElement = isArgumentElement;
        exports.isNumberElement = isNumberElement;
        exports.isDateElement = isDateElement;
        exports.isTimeElement = isTimeElement;
        exports.isSelectElement = isSelectElement;
        exports.isPluralElement = isPluralElement;
        exports.isPoundElement = isPoundElement;
        exports.isTagElement = isTagElement;
        exports.isNumberSkeleton = isNumberSkeleton;
        exports.isDateTimeSkeleton = isDateTimeSkeleton;
        exports.createLiteralElement = createLiteralElement;
        exports.createNumberElement = createNumberElement;
        var TYPE;
        (function (TYPE2) {
            TYPE2[TYPE2["literal"] = 0] = "literal";
            TYPE2[TYPE2["argument"] = 1] = "argument";
            TYPE2[TYPE2["number"] = 2] = "number";
            TYPE2[TYPE2["date"] = 3] = "date";
            TYPE2[TYPE2["time"] = 4] = "time";
            TYPE2[TYPE2["select"] = 5] = "select";
            TYPE2[TYPE2["plural"] = 6] = "plural";
            TYPE2[TYPE2["pound"] = 7] = "pound";
            TYPE2[TYPE2["tag"] = 8] = "tag";
        })(TYPE || (exports.TYPE = TYPE = {}));
        var SKELETON_TYPE;
        (function (SKELETON_TYPE2) {
            SKELETON_TYPE2[SKELETON_TYPE2["number"] = 0] = "number";
            SKELETON_TYPE2[SKELETON_TYPE2["dateTime"] = 1] = "dateTime";
        })(SKELETON_TYPE || (exports.SKELETON_TYPE = SKELETON_TYPE = {}));
        function isLiteralElement(el) {
            return el.type === TYPE.literal;
        }
        function isArgumentElement(el) {
            return el.type === TYPE.argument;
        }
        function isNumberElement(el) {
            return el.type === TYPE.number;
        }
        function isDateElement(el) {
            return el.type === TYPE.date;
        }
        function isTimeElement(el) {
            return el.type === TYPE.time;
        }
        function isSelectElement(el) {
            return el.type === TYPE.select;
        }
        function isPluralElement(el) {
            return el.type === TYPE.plural;
        }
        function isPoundElement(el) {
            return el.type === TYPE.pound;
        }
        function isTagElement(el) {
            return el.type === TYPE.tag;
        }
        function isNumberSkeleton(el) {
            return !!(el && typeof el === "object" && el.type === SKELETON_TYPE.number);
        }
        function isDateTimeSkeleton(el) {
            return !!(el && typeof el === "object" && el.type === SKELETON_TYPE.dateTime);
        }
        function createLiteralElement(value) {
            return {
                type: TYPE.literal,
                value
            };
        }
        function createNumberElement(value, style) {
            return {
                type: TYPE.number,
                value,
                style
            };
        }
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/regex.generated.js
var require_regex_generated = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/regex.generated.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.WHITE_SPACE_REGEX = exports.SPACE_SEPARATOR_REGEX = void 0;
        exports.SPACE_SEPARATOR_REGEX = /[ \xA0\u1680\u2000-\u200A\u202F\u205F\u3000]/;
        exports.WHITE_SPACE_REGEX = /[\t-\r \x85\u200E\u200F\u2028\u2029]/;
    }
});
// ../../../node_modules/@formatjs/icu-skeleton-parser/date-time.js
var require_date_time = __commonJS({
    "../../../node_modules/@formatjs/icu-skeleton-parser/date-time.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.parseDateTimeSkeleton = parseDateTimeSkeleton;
        var DATE_TIME_REGEX = /(?:[Eec]{1,6}|G{1,5}|[Qq]{1,5}|(?:[yYur]+|U{1,5})|[ML]{1,5}|d{1,2}|D{1,3}|F{1}|[abB]{1,5}|[hkHK]{1,2}|w{1,2}|W{1}|m{1,2}|s{1,2}|[zZOvVxX]{1,4})(?=([^']*'[^']*')*[^']*$)/g;
        function parseDateTimeSkeleton(skeleton) {
            var result = {};
            skeleton.replace(DATE_TIME_REGEX, function (match) {
                var len = match.length;
                switch (match[0]) {
                    // Era
                    case "G":
                        result.era = len === 4 ? "long" : len === 5 ? "narrow" : "short";
                        break;
                    // Year
                    case "y":
                        result.year = len === 2 ? "2-digit" : "numeric";
                        break;
                    case "Y":
                    case "u":
                    case "U":
                    case "r":
                        throw new RangeError("`Y/u/U/r` (year) patterns are not supported, use `y` instead");
                    // Quarter
                    case "q":
                    case "Q":
                        throw new RangeError("`q/Q` (quarter) patterns are not supported");
                    // Month
                    case "M":
                    case "L":
                        result.month = ["numeric", "2-digit", "short", "long", "narrow"][len - 1];
                        break;
                    // Week
                    case "w":
                    case "W":
                        throw new RangeError("`w/W` (week) patterns are not supported");
                    case "d":
                        result.day = ["numeric", "2-digit"][len - 1];
                        break;
                    case "D":
                    case "F":
                    case "g":
                        throw new RangeError("`D/F/g` (day) patterns are not supported, use `d` instead");
                    // Weekday
                    case "E":
                        result.weekday = len === 4 ? "long" : len === 5 ? "narrow" : "short";
                        break;
                    case "e":
                        if (len < 4) {
                            throw new RangeError("`e..eee` (weekday) patterns are not supported");
                        }
                        result.weekday = ["short", "long", "narrow", "short"][len - 4];
                        break;
                    case "c":
                        if (len < 4) {
                            throw new RangeError("`c..ccc` (weekday) patterns are not supported");
                        }
                        result.weekday = ["short", "long", "narrow", "short"][len - 4];
                        break;
                    // Period
                    case "a":
                        result.hour12 = true;
                        break;
                    case "b":
                    // am, pm, noon, midnight
                    case "B":
                        throw new RangeError("`b/B` (period) patterns are not supported, use `a` instead");
                    // Hour
                    case "h":
                        result.hourCycle = "h12";
                        result.hour = ["numeric", "2-digit"][len - 1];
                        break;
                    case "H":
                        result.hourCycle = "h23";
                        result.hour = ["numeric", "2-digit"][len - 1];
                        break;
                    case "K":
                        result.hourCycle = "h11";
                        result.hour = ["numeric", "2-digit"][len - 1];
                        break;
                    case "k":
                        result.hourCycle = "h24";
                        result.hour = ["numeric", "2-digit"][len - 1];
                        break;
                    case "j":
                    case "J":
                    case "C":
                        throw new RangeError("`j/J/C` (hour) patterns are not supported, use `h/H/K/k` instead");
                    // Minute
                    case "m":
                        result.minute = ["numeric", "2-digit"][len - 1];
                        break;
                    // Second
                    case "s":
                        result.second = ["numeric", "2-digit"][len - 1];
                        break;
                    case "S":
                    case "A":
                        throw new RangeError("`S/A` (second) patterns are not supported, use `s` instead");
                    // Zone
                    case "z":
                        result.timeZoneName = len < 4 ? "short" : "long";
                        break;
                    case "Z":
                    // 1..3, 4, 5: The ISO8601 varios formats
                    case "O":
                    // 1, 4: milliseconds in day short, long
                    case "v":
                    // 1, 4: generic non-location format
                    case "V":
                    // 1, 2, 3, 4: time zone ID or city
                    case "X":
                    // 1, 2, 3, 4: The ISO8601 varios formats
                    case "x":
                        throw new RangeError("`Z/O/v/V/X/x` (timeZone) patterns are not supported, use `z` instead");
                }
                return "";
            });
            return result;
        }
    }
});
// ../../../node_modules/@formatjs/icu-skeleton-parser/regex.generated.js
var require_regex_generated2 = __commonJS({
    "../../../node_modules/@formatjs/icu-skeleton-parser/regex.generated.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.WHITE_SPACE_REGEX = void 0;
        exports.WHITE_SPACE_REGEX = /[\t-\r \x85\u200E\u200F\u2028\u2029]/i;
    }
});
// ../../../node_modules/@formatjs/icu-skeleton-parser/number.js
var require_number = __commonJS({
    "../../../node_modules/@formatjs/icu-skeleton-parser/number.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.parseNumberSkeletonFromString = parseNumberSkeletonFromString;
        exports.parseNumberSkeleton = parseNumberSkeleton;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var regex_generated_1 = require_regex_generated2();
        function parseNumberSkeletonFromString(skeleton) {
            if (skeleton.length === 0) {
                throw new Error("Number skeleton cannot be empty");
            }
            var stringTokens = skeleton.split(regex_generated_1.WHITE_SPACE_REGEX).filter(function (x) {
                return x.length > 0;
            });
            var tokens = [];
            for (var _i = 0, stringTokens_1 = stringTokens; _i < stringTokens_1.length; _i++) {
                var stringToken = stringTokens_1[_i];
                var stemAndOptions = stringToken.split("/");
                if (stemAndOptions.length === 0) {
                    throw new Error("Invalid number skeleton");
                }
                var stem = stemAndOptions[0], options = stemAndOptions.slice(1);
                for (var _a = 0, options_1 = options; _a < options_1.length; _a++) {
                    var option = options_1[_a];
                    if (option.length === 0) {
                        throw new Error("Invalid number skeleton");
                    }
                }
                tokens.push({ stem, options });
            }
            return tokens;
        }
        function icuUnitToEcma(unit) {
            return unit.replace(/^(.*?)-/, "");
        }
        var FRACTION_PRECISION_REGEX = /^\.(?:(0+)(\*)?|(#+)|(0+)(#+))$/g;
        var SIGNIFICANT_PRECISION_REGEX = /^(@+)?(\+|#+)?[rs]?$/g;
        var INTEGER_WIDTH_REGEX = /(\*)(0+)|(#+)(0+)|(0+)/g;
        var CONCISE_INTEGER_WIDTH_REGEX = /^(0+)$/;
        function parseSignificantPrecision(str) {
            var result = {};
            if (str[str.length - 1] === "r") {
                result.roundingPriority = "morePrecision";
            }
            else if (str[str.length - 1] === "s") {
                result.roundingPriority = "lessPrecision";
            }
            str.replace(SIGNIFICANT_PRECISION_REGEX, function (_, g1, g2) {
                if (typeof g2 !== "string") {
                    result.minimumSignificantDigits = g1.length;
                    result.maximumSignificantDigits = g1.length;
                }
                else if (g2 === "+") {
                    result.minimumSignificantDigits = g1.length;
                }
                else if (g1[0] === "#") {
                    result.maximumSignificantDigits = g1.length;
                }
                else {
                    result.minimumSignificantDigits = g1.length;
                    result.maximumSignificantDigits = g1.length + (typeof g2 === "string" ? g2.length : 0);
                }
                return "";
            });
            return result;
        }
        function parseSign(str) {
            switch (str) {
                case "sign-auto":
                    return {
                        signDisplay: "auto"
                    };
                case "sign-accounting":
                case "()":
                    return {
                        currencySign: "accounting"
                    };
                case "sign-always":
                case "+!":
                    return {
                        signDisplay: "always"
                    };
                case "sign-accounting-always":
                case "()!":
                    return {
                        signDisplay: "always",
                        currencySign: "accounting"
                    };
                case "sign-except-zero":
                case "+?":
                    return {
                        signDisplay: "exceptZero"
                    };
                case "sign-accounting-except-zero":
                case "()?":
                    return {
                        signDisplay: "exceptZero",
                        currencySign: "accounting"
                    };
                case "sign-never":
                case "+_":
                    return {
                        signDisplay: "never"
                    };
            }
        }
        function parseConciseScientificAndEngineeringStem(stem) {
            var result;
            if (stem[0] === "E" && stem[1] === "E") {
                result = {
                    notation: "engineering"
                };
                stem = stem.slice(2);
            }
            else if (stem[0] === "E") {
                result = {
                    notation: "scientific"
                };
                stem = stem.slice(1);
            }
            if (result) {
                var signDisplay = stem.slice(0, 2);
                if (signDisplay === "+!") {
                    result.signDisplay = "always";
                    stem = stem.slice(2);
                }
                else if (signDisplay === "+?") {
                    result.signDisplay = "exceptZero";
                    stem = stem.slice(2);
                }
                if (!CONCISE_INTEGER_WIDTH_REGEX.test(stem)) {
                    throw new Error("Malformed concise eng/scientific notation");
                }
                result.minimumIntegerDigits = stem.length;
            }
            return result;
        }
        function parseNotationOptions(opt) {
            var result = {};
            var signOpts = parseSign(opt);
            if (signOpts) {
                return signOpts;
            }
            return result;
        }
        function parseNumberSkeleton(tokens) {
            var result = {};
            for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
                var token = tokens_1[_i];
                switch (token.stem) {
                    case "percent":
                    case "%":
                        result.style = "percent";
                        continue;
                    case "%x100":
                        result.style = "percent";
                        result.scale = 100;
                        continue;
                    case "currency":
                        result.style = "currency";
                        result.currency = token.options[0];
                        continue;
                    case "group-off":
                    case ",_":
                        result.useGrouping = false;
                        continue;
                    case "precision-integer":
                    case ".":
                        result.maximumFractionDigits = 0;
                        continue;
                    case "measure-unit":
                    case "unit":
                        result.style = "unit";
                        result.unit = icuUnitToEcma(token.options[0]);
                        continue;
                    case "compact-short":
                    case "K":
                        result.notation = "compact";
                        result.compactDisplay = "short";
                        continue;
                    case "compact-long":
                    case "KK":
                        result.notation = "compact";
                        result.compactDisplay = "long";
                        continue;
                    case "scientific":
                        result = tslib_1.__assign(tslib_1.__assign(tslib_1.__assign({}, result), { notation: "scientific" }), token.options.reduce(function (all, opt2) {
                            return tslib_1.__assign(tslib_1.__assign({}, all), parseNotationOptions(opt2));
                        }, {}));
                        continue;
                    case "engineering":
                        result = tslib_1.__assign(tslib_1.__assign(tslib_1.__assign({}, result), { notation: "engineering" }), token.options.reduce(function (all, opt2) {
                            return tslib_1.__assign(tslib_1.__assign({}, all), parseNotationOptions(opt2));
                        }, {}));
                        continue;
                    case "notation-simple":
                        result.notation = "standard";
                        continue;
                    // https://github.com/unicode-org/icu/blob/master/icu4c/source/i18n/unicode/unumberformatter.h
                    case "unit-width-narrow":
                        result.currencyDisplay = "narrowSymbol";
                        result.unitDisplay = "narrow";
                        continue;
                    case "unit-width-short":
                        result.currencyDisplay = "code";
                        result.unitDisplay = "short";
                        continue;
                    case "unit-width-full-name":
                        result.currencyDisplay = "name";
                        result.unitDisplay = "long";
                        continue;
                    case "unit-width-iso-code":
                        result.currencyDisplay = "symbol";
                        continue;
                    case "scale":
                        result.scale = parseFloat(token.options[0]);
                        continue;
                    case "rounding-mode-floor":
                        result.roundingMode = "floor";
                        continue;
                    case "rounding-mode-ceiling":
                        result.roundingMode = "ceil";
                        continue;
                    case "rounding-mode-down":
                        result.roundingMode = "trunc";
                        continue;
                    case "rounding-mode-up":
                        result.roundingMode = "expand";
                        continue;
                    case "rounding-mode-half-even":
                        result.roundingMode = "halfEven";
                        continue;
                    case "rounding-mode-half-down":
                        result.roundingMode = "halfTrunc";
                        continue;
                    case "rounding-mode-half-up":
                        result.roundingMode = "halfExpand";
                        continue;
                    // https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html#integer-width
                    case "integer-width":
                        if (token.options.length > 1) {
                            throw new RangeError("integer-width stems only accept a single optional option");
                        }
                        token.options[0].replace(INTEGER_WIDTH_REGEX, function (_, g1, g2, g3, g4, g5) {
                            if (g1) {
                                result.minimumIntegerDigits = g2.length;
                            }
                            else if (g3 && g4) {
                                throw new Error("We currently do not support maximum integer digits");
                            }
                            else if (g5) {
                                throw new Error("We currently do not support exact integer digits");
                            }
                            return "";
                        });
                        continue;
                }
                if (CONCISE_INTEGER_WIDTH_REGEX.test(token.stem)) {
                    result.minimumIntegerDigits = token.stem.length;
                    continue;
                }
                if (FRACTION_PRECISION_REGEX.test(token.stem)) {
                    if (token.options.length > 1) {
                        throw new RangeError("Fraction-precision stems only accept a single optional option");
                    }
                    token.stem.replace(FRACTION_PRECISION_REGEX, function (_, g1, g2, g3, g4, g5) {
                        if (g2 === "*") {
                            result.minimumFractionDigits = g1.length;
                        }
                        else if (g3 && g3[0] === "#") {
                            result.maximumFractionDigits = g3.length;
                        }
                        else if (g4 && g5) {
                            result.minimumFractionDigits = g4.length;
                            result.maximumFractionDigits = g4.length + g5.length;
                        }
                        else {
                            result.minimumFractionDigits = g1.length;
                            result.maximumFractionDigits = g1.length;
                        }
                        return "";
                    });
                    var opt = token.options[0];
                    if (opt === "w") {
                        result = tslib_1.__assign(tslib_1.__assign({}, result), { trailingZeroDisplay: "stripIfInteger" });
                    }
                    else if (opt) {
                        result = tslib_1.__assign(tslib_1.__assign({}, result), parseSignificantPrecision(opt));
                    }
                    continue;
                }
                if (SIGNIFICANT_PRECISION_REGEX.test(token.stem)) {
                    result = tslib_1.__assign(tslib_1.__assign({}, result), parseSignificantPrecision(token.stem));
                    continue;
                }
                var signOpts = parseSign(token.stem);
                if (signOpts) {
                    result = tslib_1.__assign(tslib_1.__assign({}, result), signOpts);
                }
                var conciseScientificAndEngineeringOpts = parseConciseScientificAndEngineeringStem(token.stem);
                if (conciseScientificAndEngineeringOpts) {
                    result = tslib_1.__assign(tslib_1.__assign({}, result), conciseScientificAndEngineeringOpts);
                }
            }
            return result;
        }
    }
});
// ../../../node_modules/@formatjs/icu-skeleton-parser/index.js
var require_icu_skeleton_parser = __commonJS({
    "../../../node_modules/@formatjs/icu-skeleton-parser/index.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        tslib_1.__exportStar(require_date_time(), exports);
        tslib_1.__exportStar(require_number(), exports);
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/time-data.generated.js
var require_time_data_generated = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/time-data.generated.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.timeData = void 0;
        exports.timeData = {
            "001": [
                "H",
                "h"
            ],
            "419": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "AC": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "AD": [
                "H",
                "hB"
            ],
            "AE": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "AF": [
                "H",
                "hb",
                "hB",
                "h"
            ],
            "AG": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "AI": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "AL": [
                "h",
                "H",
                "hB"
            ],
            "AM": [
                "H",
                "hB"
            ],
            "AO": [
                "H",
                "hB"
            ],
            "AR": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "AS": [
                "h",
                "H"
            ],
            "AT": [
                "H",
                "hB"
            ],
            "AU": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "AW": [
                "H",
                "hB"
            ],
            "AX": [
                "H"
            ],
            "AZ": [
                "H",
                "hB",
                "h"
            ],
            "BA": [
                "H",
                "hB",
                "h"
            ],
            "BB": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "BD": [
                "h",
                "hB",
                "H"
            ],
            "BE": [
                "H",
                "hB"
            ],
            "BF": [
                "H",
                "hB"
            ],
            "BG": [
                "H",
                "hB",
                "h"
            ],
            "BH": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "BI": [
                "H",
                "h"
            ],
            "BJ": [
                "H",
                "hB"
            ],
            "BL": [
                "H",
                "hB"
            ],
            "BM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "BN": [
                "hb",
                "hB",
                "h",
                "H"
            ],
            "BO": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "BQ": [
                "H"
            ],
            "BR": [
                "H",
                "hB"
            ],
            "BS": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "BT": [
                "h",
                "H"
            ],
            "BW": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "BY": [
                "H",
                "h"
            ],
            "BZ": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "CA": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "CC": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "CD": [
                "hB",
                "H"
            ],
            "CF": [
                "H",
                "h",
                "hB"
            ],
            "CG": [
                "H",
                "hB"
            ],
            "CH": [
                "H",
                "hB",
                "h"
            ],
            "CI": [
                "H",
                "hB"
            ],
            "CK": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "CL": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "CM": [
                "H",
                "h",
                "hB"
            ],
            "CN": [
                "H",
                "hB",
                "hb",
                "h"
            ],
            "CO": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "CP": [
                "H"
            ],
            "CR": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "CU": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "CV": [
                "H",
                "hB"
            ],
            "CW": [
                "H",
                "hB"
            ],
            "CX": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "CY": [
                "h",
                "H",
                "hb",
                "hB"
            ],
            "CZ": [
                "H"
            ],
            "DE": [
                "H",
                "hB"
            ],
            "DG": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "DJ": [
                "h",
                "H"
            ],
            "DK": [
                "H"
            ],
            "DM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "DO": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "DZ": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "EA": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "EC": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "EE": [
                "H",
                "hB"
            ],
            "EG": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "EH": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "ER": [
                "h",
                "H"
            ],
            "ES": [
                "H",
                "hB",
                "h",
                "hb"
            ],
            "ET": [
                "hB",
                "hb",
                "h",
                "H"
            ],
            "FI": [
                "H"
            ],
            "FJ": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "FK": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "FM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "FO": [
                "H",
                "h"
            ],
            "FR": [
                "H",
                "hB"
            ],
            "GA": [
                "H",
                "hB"
            ],
            "GB": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "GD": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "GE": [
                "H",
                "hB",
                "h"
            ],
            "GF": [
                "H",
                "hB"
            ],
            "GG": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "GH": [
                "h",
                "H"
            ],
            "GI": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "GL": [
                "H",
                "h"
            ],
            "GM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "GN": [
                "H",
                "hB"
            ],
            "GP": [
                "H",
                "hB"
            ],
            "GQ": [
                "H",
                "hB",
                "h",
                "hb"
            ],
            "GR": [
                "h",
                "H",
                "hb",
                "hB"
            ],
            "GT": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "GU": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "GW": [
                "H",
                "hB"
            ],
            "GY": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "HK": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "HN": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "HR": [
                "H",
                "hB"
            ],
            "HU": [
                "H",
                "h"
            ],
            "IC": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "ID": [
                "H"
            ],
            "IE": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "IL": [
                "H",
                "hB"
            ],
            "IM": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "IN": [
                "h",
                "H"
            ],
            "IO": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "IQ": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "IR": [
                "hB",
                "H"
            ],
            "IS": [
                "H"
            ],
            "IT": [
                "H",
                "hB"
            ],
            "JE": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "JM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "JO": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "JP": [
                "H",
                "K",
                "h"
            ],
            "KE": [
                "hB",
                "hb",
                "H",
                "h"
            ],
            "KG": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "KH": [
                "hB",
                "h",
                "H",
                "hb"
            ],
            "KI": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "KM": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "KN": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "KP": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "KR": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "KW": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "KY": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "KZ": [
                "H",
                "hB"
            ],
            "LA": [
                "H",
                "hb",
                "hB",
                "h"
            ],
            "LB": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "LC": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "LI": [
                "H",
                "hB",
                "h"
            ],
            "LK": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "LR": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "LS": [
                "h",
                "H"
            ],
            "LT": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "LU": [
                "H",
                "h",
                "hB"
            ],
            "LV": [
                "H",
                "hB",
                "hb",
                "h"
            ],
            "LY": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "MA": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "MC": [
                "H",
                "hB"
            ],
            "MD": [
                "H",
                "hB"
            ],
            "ME": [
                "H",
                "hB",
                "h"
            ],
            "MF": [
                "H",
                "hB"
            ],
            "MG": [
                "H",
                "h"
            ],
            "MH": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "MK": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "ML": [
                "H"
            ],
            "MM": [
                "hB",
                "hb",
                "H",
                "h"
            ],
            "MN": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "MO": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "MP": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "MQ": [
                "H",
                "hB"
            ],
            "MR": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "MS": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "MT": [
                "H",
                "h"
            ],
            "MU": [
                "H",
                "h"
            ],
            "MV": [
                "H",
                "h"
            ],
            "MW": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "MX": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "MY": [
                "hb",
                "hB",
                "h",
                "H"
            ],
            "MZ": [
                "H",
                "hB"
            ],
            "NA": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "NC": [
                "H",
                "hB"
            ],
            "NE": [
                "H"
            ],
            "NF": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "NG": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "NI": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "NL": [
                "H",
                "hB"
            ],
            "NO": [
                "H",
                "h"
            ],
            "NP": [
                "H",
                "h",
                "hB"
            ],
            "NR": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "NU": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "NZ": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "OM": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "PA": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "PE": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "PF": [
                "H",
                "h",
                "hB"
            ],
            "PG": [
                "h",
                "H"
            ],
            "PH": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "PK": [
                "h",
                "hB",
                "H"
            ],
            "PL": [
                "H",
                "h"
            ],
            "PM": [
                "H",
                "hB"
            ],
            "PN": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "PR": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "PS": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "PT": [
                "H",
                "hB"
            ],
            "PW": [
                "h",
                "H"
            ],
            "PY": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "QA": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "RE": [
                "H",
                "hB"
            ],
            "RO": [
                "H",
                "hB"
            ],
            "RS": [
                "H",
                "hB",
                "h"
            ],
            "RU": [
                "H"
            ],
            "RW": [
                "H",
                "h"
            ],
            "SA": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "SB": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "SC": [
                "H",
                "h",
                "hB"
            ],
            "SD": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "SE": [
                "H"
            ],
            "SG": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "SH": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "SI": [
                "H",
                "hB"
            ],
            "SJ": [
                "H"
            ],
            "SK": [
                "H"
            ],
            "SL": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "SM": [
                "H",
                "h",
                "hB"
            ],
            "SN": [
                "H",
                "h",
                "hB"
            ],
            "SO": [
                "h",
                "H"
            ],
            "SR": [
                "H",
                "hB"
            ],
            "SS": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "ST": [
                "H",
                "hB"
            ],
            "SV": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "SX": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "SY": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "SZ": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "TA": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "TC": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "TD": [
                "h",
                "H",
                "hB"
            ],
            "TF": [
                "H",
                "h",
                "hB"
            ],
            "TG": [
                "H",
                "hB"
            ],
            "TH": [
                "H",
                "h"
            ],
            "TJ": [
                "H",
                "h"
            ],
            "TL": [
                "H",
                "hB",
                "hb",
                "h"
            ],
            "TM": [
                "H",
                "h"
            ],
            "TN": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "TO": [
                "h",
                "H"
            ],
            "TR": [
                "H",
                "hB"
            ],
            "TT": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "TW": [
                "hB",
                "hb",
                "h",
                "H"
            ],
            "TZ": [
                "hB",
                "hb",
                "H",
                "h"
            ],
            "UA": [
                "H",
                "hB",
                "h"
            ],
            "UG": [
                "hB",
                "hb",
                "H",
                "h"
            ],
            "UM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "US": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "UY": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "UZ": [
                "H",
                "hB",
                "h"
            ],
            "VA": [
                "H",
                "h",
                "hB"
            ],
            "VC": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "VE": [
                "h",
                "H",
                "hB",
                "hb"
            ],
            "VG": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "VI": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "VN": [
                "H",
                "h"
            ],
            "VU": [
                "h",
                "H"
            ],
            "WF": [
                "H",
                "hB"
            ],
            "WS": [
                "h",
                "H"
            ],
            "XK": [
                "H",
                "hB",
                "h"
            ],
            "YE": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "YT": [
                "H",
                "hB"
            ],
            "ZA": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "ZM": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "ZW": [
                "H",
                "h"
            ],
            "af-ZA": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "ar-001": [
                "h",
                "hB",
                "hb",
                "H"
            ],
            "ca-ES": [
                "H",
                "h",
                "hB"
            ],
            "en-001": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "en-HK": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "en-IL": [
                "H",
                "h",
                "hb",
                "hB"
            ],
            "en-MY": [
                "h",
                "hb",
                "H",
                "hB"
            ],
            "es-BR": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "es-ES": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "es-GQ": [
                "H",
                "h",
                "hB",
                "hb"
            ],
            "fr-CA": [
                "H",
                "h",
                "hB"
            ],
            "gl-ES": [
                "H",
                "h",
                "hB"
            ],
            "gu-IN": [
                "hB",
                "hb",
                "h",
                "H"
            ],
            "hi-IN": [
                "hB",
                "h",
                "H"
            ],
            "it-CH": [
                "H",
                "h",
                "hB"
            ],
            "it-IT": [
                "H",
                "h",
                "hB"
            ],
            "kn-IN": [
                "hB",
                "h",
                "H"
            ],
            "ml-IN": [
                "hB",
                "h",
                "H"
            ],
            "mr-IN": [
                "hB",
                "hb",
                "h",
                "H"
            ],
            "pa-IN": [
                "hB",
                "hb",
                "h",
                "H"
            ],
            "ta-IN": [
                "hB",
                "h",
                "hb",
                "H"
            ],
            "te-IN": [
                "hB",
                "h",
                "H"
            ],
            "zu-ZA": [
                "H",
                "hB",
                "hb",
                "h"
            ]
        };
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/date-time-pattern-generator.js
var require_date_time_pattern_generator = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/date-time-pattern-generator.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.getBestPattern = getBestPattern;
        var time_data_generated_1 = require_time_data_generated();
        function getBestPattern(skeleton, locale) {
            var skeletonCopy = "";
            for (var patternPos = 0; patternPos < skeleton.length; patternPos++) {
                var patternChar = skeleton.charAt(patternPos);
                if (patternChar === "j") {
                    var extraLength = 0;
                    while (patternPos + 1 < skeleton.length && skeleton.charAt(patternPos + 1) === patternChar) {
                        extraLength++;
                        patternPos++;
                    }
                    var hourLen = 1 + (extraLength & 1);
                    var dayPeriodLen = extraLength < 2 ? 1 : 3 + (extraLength >> 1);
                    var dayPeriodChar = "a";
                    var hourChar = getDefaultHourSymbolFromLocale(locale);
                    if (hourChar == "H" || hourChar == "k") {
                        dayPeriodLen = 0;
                    }
                    while (dayPeriodLen-- > 0) {
                        skeletonCopy += dayPeriodChar;
                    }
                    while (hourLen-- > 0) {
                        skeletonCopy = hourChar + skeletonCopy;
                    }
                }
                else if (patternChar === "J") {
                    skeletonCopy += "H";
                }
                else {
                    skeletonCopy += patternChar;
                }
            }
            return skeletonCopy;
        }
        function getDefaultHourSymbolFromLocale(locale) {
            var hourCycle = locale.hourCycle;
            if (hourCycle === void 0 && // @ts-ignore hourCycle(s) is not identified yet
                locale.hourCycles && // @ts-ignore
                locale.hourCycles.length) {
                hourCycle = locale.hourCycles[0];
            }
            if (hourCycle) {
                switch (hourCycle) {
                    case "h24":
                        return "k";
                    case "h23":
                        return "H";
                    case "h12":
                        return "h";
                    case "h11":
                        return "K";
                    default:
                        throw new Error("Invalid hourCycle");
                }
            }
            var languageTag = locale.language;
            var regionTag;
            if (languageTag !== "root") {
                regionTag = locale.maximize().region;
            }
            var hourCycles = time_data_generated_1.timeData[regionTag || ""] || time_data_generated_1.timeData[languageTag || ""] || time_data_generated_1.timeData["".concat(languageTag, "-001")] || time_data_generated_1.timeData["001"];
            return hourCycles[0];
        }
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/parser.js
var require_parser = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/parser.js"(exports) {
        "use strict";
        var _a;
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.Parser = void 0;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var error_1 = require_error();
        var types_1 = require_types();
        var regex_generated_1 = require_regex_generated();
        var icu_skeleton_parser_1 = require_icu_skeleton_parser();
        var date_time_pattern_generator_1 = require_date_time_pattern_generator();
        var SPACE_SEPARATOR_START_REGEX = new RegExp("^".concat(regex_generated_1.SPACE_SEPARATOR_REGEX.source, "*"));
        var SPACE_SEPARATOR_END_REGEX = new RegExp("".concat(regex_generated_1.SPACE_SEPARATOR_REGEX.source, "*$"));
        function createLocation(start, end) {
            return { start, end };
        }
        var hasNativeStartsWith = !!String.prototype.startsWith && "_a".startsWith("a", 1);
        var hasNativeFromCodePoint = !!String.fromCodePoint;
        var hasNativeFromEntries = !!Object.fromEntries;
        var hasNativeCodePointAt = !!String.prototype.codePointAt;
        var hasTrimStart = !!String.prototype.trimStart;
        var hasTrimEnd = !!String.prototype.trimEnd;
        var hasNativeIsSafeInteger = !!Number.isSafeInteger;
        var isSafeInteger = hasNativeIsSafeInteger ? Number.isSafeInteger : function (n2) {
            return typeof n2 === "number" && isFinite(n2) && Math.floor(n2) === n2 && Math.abs(n2) <= 9007199254740991;
        };
        var REGEX_SUPPORTS_U_AND_Y = true;
        try {
            re = RE("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
            REGEX_SUPPORTS_U_AND_Y = ((_a = re.exec("a")) === null || _a === void 0 ? void 0 : _a[0]) === "a";
        }
        catch (_) {
            REGEX_SUPPORTS_U_AND_Y = false;
        }
        var re;
        var startsWith = hasNativeStartsWith ? (
        // Native
        function startsWith2(s2, search, position) {
            return s2.startsWith(search, position);
        }) : (
        // For IE11
        function startsWith2(s2, search, position) {
            return s2.slice(position, position + search.length) === search;
        });
        var fromCodePoint = hasNativeFromCodePoint ? String.fromCodePoint : (
        // IE11
        function fromCodePoint2() {
            var codePoints = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                codePoints[_i] = arguments[_i];
            }
            var elements = "";
            var length = codePoints.length;
            var i2 = 0;
            var code;
            while (length > i2) {
                code = codePoints[i2++];
                if (code > 1114111)
                    throw RangeError(code + " is not a valid code point");
                elements += code < 65536 ? String.fromCharCode(code) : String.fromCharCode(((code -= 65536) >> 10) + 55296, code % 1024 + 56320);
            }
            return elements;
        });
        var fromEntries = (
        // native
        hasNativeFromEntries ? Object.fromEntries : (
        // Ponyfill
        function fromEntries2(entries) {
            var obj = {};
            for (var _i = 0, entries_1 = entries; _i < entries_1.length; _i++) {
                var _a2 = entries_1[_i], k = _a2[0], v = _a2[1];
                obj[k] = v;
            }
            return obj;
        }));
        var codePointAt = hasNativeCodePointAt ? (
        // Native
        function codePointAt2(s2, index) {
            return s2.codePointAt(index);
        }) : (
        // IE 11
        function codePointAt2(s2, index) {
            var size = s2.length;
            if (index < 0 || index >= size) {
                return void 0;
            }
            var first = s2.charCodeAt(index);
            var second;
            return first < 55296 || first > 56319 || index + 1 === size || (second = s2.charCodeAt(index + 1)) < 56320 || second > 57343 ? first : (first - 55296 << 10) + (second - 56320) + 65536;
        });
        var trimStart = hasTrimStart ? (
        // Native
        function trimStart2(s2) {
            return s2.trimStart();
        }) : (
        // Ponyfill
        function trimStart2(s2) {
            return s2.replace(SPACE_SEPARATOR_START_REGEX, "");
        });
        var trimEnd = hasTrimEnd ? (
        // Native
        function trimEnd2(s2) {
            return s2.trimEnd();
        }) : (
        // Ponyfill
        function trimEnd2(s2) {
            return s2.replace(SPACE_SEPARATOR_END_REGEX, "");
        });
        function RE(s2, flag) {
            return new RegExp(s2, flag);
        }
        var matchIdentifierAtIndex;
        if (REGEX_SUPPORTS_U_AND_Y) {
            IDENTIFIER_PREFIX_RE_1 = RE("([^\\p{White_Space}\\p{Pattern_Syntax}]*)", "yu");
            matchIdentifierAtIndex = function matchIdentifierAtIndex2(s2, index) {
                var _a2;
                IDENTIFIER_PREFIX_RE_1.lastIndex = index;
                var match = IDENTIFIER_PREFIX_RE_1.exec(s2);
                return (_a2 = match[1]) !== null && _a2 !== void 0 ? _a2 : "";
            };
        }
        else {
            matchIdentifierAtIndex = function matchIdentifierAtIndex2(s2, index) {
                var match = [];
                while (true) {
                    var c2 = codePointAt(s2, index);
                    if (c2 === void 0 || _isWhiteSpace(c2) || _isPatternSyntax(c2)) {
                        break;
                    }
                    match.push(c2);
                    index += c2 >= 65536 ? 2 : 1;
                }
                return fromCodePoint.apply(void 0, match);
            };
        }
        var IDENTIFIER_PREFIX_RE_1;
        var Parser = (
        /** @class */
        (function () {
            function Parser2(message, options) {
                if (options === void 0) {
                    options = {};
                }
                this.message = message;
                this.position = { offset: 0, line: 1, column: 1 };
                this.ignoreTag = !!options.ignoreTag;
                this.locale = options.locale;
                this.requiresOtherClause = !!options.requiresOtherClause;
                this.shouldParseSkeletons = !!options.shouldParseSkeletons;
            }
            Parser2.prototype.parse = function () {
                if (this.offset() !== 0) {
                    throw Error("parser can only be used once");
                }
                return this.parseMessage(0, "", false);
            };
            Parser2.prototype.parseMessage = function (nestingLevel, parentArgType, expectingCloseTag) {
                var elements = [];
                while (!this.isEOF()) {
                    var char = this.char();
                    if (char === 123) {
                        var result = this.parseArgument(nestingLevel, expectingCloseTag);
                        if (result.err) {
                            return result;
                        }
                        elements.push(result.val);
                    }
                    else if (char === 125 && nestingLevel > 0) {
                        break;
                    }
                    else if (char === 35 && (parentArgType === "plural" || parentArgType === "selectordinal")) {
                        var position = this.clonePosition();
                        this.bump();
                        elements.push({
                            type: types_1.TYPE.pound,
                            location: createLocation(position, this.clonePosition())
                        });
                    }
                    else if (char === 60 && !this.ignoreTag && this.peek() === 47) {
                        if (expectingCloseTag) {
                            break;
                        }
                        else {
                            return this.error(error_1.ErrorKind.UNMATCHED_CLOSING_TAG, createLocation(this.clonePosition(), this.clonePosition()));
                        }
                    }
                    else if (char === 60 && !this.ignoreTag && _isAlpha(this.peek() || 0)) {
                        var result = this.parseTag(nestingLevel, parentArgType);
                        if (result.err) {
                            return result;
                        }
                        elements.push(result.val);
                    }
                    else {
                        var result = this.parseLiteral(nestingLevel, parentArgType);
                        if (result.err) {
                            return result;
                        }
                        elements.push(result.val);
                    }
                }
                return { val: elements, err: null };
            };
            Parser2.prototype.parseTag = function (nestingLevel, parentArgType) {
                var startPosition = this.clonePosition();
                this.bump();
                var tagName = this.parseTagName();
                this.bumpSpace();
                if (this.bumpIf("/>")) {
                    return {
                        val: {
                            type: types_1.TYPE.literal,
                            value: "<".concat(tagName, "/>"),
                            location: createLocation(startPosition, this.clonePosition())
                        },
                        err: null
                    };
                }
                else if (this.bumpIf(">")) {
                    var childrenResult = this.parseMessage(nestingLevel + 1, parentArgType, true);
                    if (childrenResult.err) {
                        return childrenResult;
                    }
                    var children = childrenResult.val;
                    var endTagStartPosition = this.clonePosition();
                    if (this.bumpIf("</")) {
                        if (this.isEOF() || !_isAlpha(this.char())) {
                            return this.error(error_1.ErrorKind.INVALID_TAG, createLocation(endTagStartPosition, this.clonePosition()));
                        }
                        var closingTagNameStartPosition = this.clonePosition();
                        var closingTagName = this.parseTagName();
                        if (tagName !== closingTagName) {
                            return this.error(error_1.ErrorKind.UNMATCHED_CLOSING_TAG, createLocation(closingTagNameStartPosition, this.clonePosition()));
                        }
                        this.bumpSpace();
                        if (!this.bumpIf(">")) {
                            return this.error(error_1.ErrorKind.INVALID_TAG, createLocation(endTagStartPosition, this.clonePosition()));
                        }
                        return {
                            val: {
                                type: types_1.TYPE.tag,
                                value: tagName,
                                children,
                                location: createLocation(startPosition, this.clonePosition())
                            },
                            err: null
                        };
                    }
                    else {
                        return this.error(error_1.ErrorKind.UNCLOSED_TAG, createLocation(startPosition, this.clonePosition()));
                    }
                }
                else {
                    return this.error(error_1.ErrorKind.INVALID_TAG, createLocation(startPosition, this.clonePosition()));
                }
            };
            Parser2.prototype.parseTagName = function () {
                var startOffset = this.offset();
                this.bump();
                while (!this.isEOF() && _isPotentialElementNameChar(this.char())) {
                    this.bump();
                }
                return this.message.slice(startOffset, this.offset());
            };
            Parser2.prototype.parseLiteral = function (nestingLevel, parentArgType) {
                var start = this.clonePosition();
                var value = "";
                while (true) {
                    var parseQuoteResult = this.tryParseQuote(parentArgType);
                    if (parseQuoteResult) {
                        value += parseQuoteResult;
                        continue;
                    }
                    var parseUnquotedResult = this.tryParseUnquoted(nestingLevel, parentArgType);
                    if (parseUnquotedResult) {
                        value += parseUnquotedResult;
                        continue;
                    }
                    var parseLeftAngleResult = this.tryParseLeftAngleBracket();
                    if (parseLeftAngleResult) {
                        value += parseLeftAngleResult;
                        continue;
                    }
                    break;
                }
                var location = createLocation(start, this.clonePosition());
                return {
                    val: { type: types_1.TYPE.literal, value, location },
                    err: null
                };
            };
            Parser2.prototype.tryParseLeftAngleBracket = function () {
                if (!this.isEOF() && this.char() === 60 && (this.ignoreTag || // If at the opening tag or closing tag position, bail.
                    !_isAlphaOrSlash(this.peek() || 0))) {
                    this.bump();
                    return "<";
                }
                return null;
            };
            Parser2.prototype.tryParseQuote = function (parentArgType) {
                if (this.isEOF() || this.char() !== 39) {
                    return null;
                }
                switch (this.peek()) {
                    case 39:
                        this.bump();
                        this.bump();
                        return "'";
                    // '{', '<', '>', '}'
                    case 123:
                    case 60:
                    case 62:
                    case 125:
                        break;
                    case 35:
                        if (parentArgType === "plural" || parentArgType === "selectordinal") {
                            break;
                        }
                        return null;
                    default:
                        return null;
                }
                this.bump();
                var codePoints = [this.char()];
                this.bump();
                while (!this.isEOF()) {
                    var ch = this.char();
                    if (ch === 39) {
                        if (this.peek() === 39) {
                            codePoints.push(39);
                            this.bump();
                        }
                        else {
                            this.bump();
                            break;
                        }
                    }
                    else {
                        codePoints.push(ch);
                    }
                    this.bump();
                }
                return fromCodePoint.apply(void 0, codePoints);
            };
            Parser2.prototype.tryParseUnquoted = function (nestingLevel, parentArgType) {
                if (this.isEOF()) {
                    return null;
                }
                var ch = this.char();
                if (ch === 60 || ch === 123 || ch === 35 && (parentArgType === "plural" || parentArgType === "selectordinal") || ch === 125 && nestingLevel > 0) {
                    return null;
                }
                else {
                    this.bump();
                    return fromCodePoint(ch);
                }
            };
            Parser2.prototype.parseArgument = function (nestingLevel, expectingCloseTag) {
                var openingBracePosition = this.clonePosition();
                this.bump();
                this.bumpSpace();
                if (this.isEOF()) {
                    return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_CLOSING_BRACE, createLocation(openingBracePosition, this.clonePosition()));
                }
                if (this.char() === 125) {
                    this.bump();
                    return this.error(error_1.ErrorKind.EMPTY_ARGUMENT, createLocation(openingBracePosition, this.clonePosition()));
                }
                var value = this.parseIdentifierIfPossible().value;
                if (!value) {
                    return this.error(error_1.ErrorKind.MALFORMED_ARGUMENT, createLocation(openingBracePosition, this.clonePosition()));
                }
                this.bumpSpace();
                if (this.isEOF()) {
                    return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_CLOSING_BRACE, createLocation(openingBracePosition, this.clonePosition()));
                }
                switch (this.char()) {
                    // Simple argument: `{name}`
                    case 125: {
                        this.bump();
                        return {
                            val: {
                                type: types_1.TYPE.argument,
                                // value does not include the opening and closing braces.
                                value,
                                location: createLocation(openingBracePosition, this.clonePosition())
                            },
                            err: null
                        };
                    }
                    // Argument with options: `{name, format, ...}`
                    case 44: {
                        this.bump();
                        this.bumpSpace();
                        if (this.isEOF()) {
                            return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_CLOSING_BRACE, createLocation(openingBracePosition, this.clonePosition()));
                        }
                        return this.parseArgumentOptions(nestingLevel, expectingCloseTag, value, openingBracePosition);
                    }
                    default:
                        return this.error(error_1.ErrorKind.MALFORMED_ARGUMENT, createLocation(openingBracePosition, this.clonePosition()));
                }
            };
            Parser2.prototype.parseIdentifierIfPossible = function () {
                var startingPosition = this.clonePosition();
                var startOffset = this.offset();
                var value = matchIdentifierAtIndex(this.message, startOffset);
                var endOffset = startOffset + value.length;
                this.bumpTo(endOffset);
                var endPosition = this.clonePosition();
                var location = createLocation(startingPosition, endPosition);
                return { value, location };
            };
            Parser2.prototype.parseArgumentOptions = function (nestingLevel, expectingCloseTag, value, openingBracePosition) {
                var _a2;
                var typeStartPosition = this.clonePosition();
                var argType = this.parseIdentifierIfPossible().value;
                var typeEndPosition = this.clonePosition();
                switch (argType) {
                    case "":
                        return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_TYPE, createLocation(typeStartPosition, typeEndPosition));
                    case "number":
                    case "date":
                    case "time": {
                        this.bumpSpace();
                        var styleAndLocation = null;
                        if (this.bumpIf(",")) {
                            this.bumpSpace();
                            var styleStartPosition = this.clonePosition();
                            var result = this.parseSimpleArgStyleIfPossible();
                            if (result.err) {
                                return result;
                            }
                            var style = trimEnd(result.val);
                            if (style.length === 0) {
                                return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_STYLE, createLocation(this.clonePosition(), this.clonePosition()));
                            }
                            var styleLocation = createLocation(styleStartPosition, this.clonePosition());
                            styleAndLocation = { style, styleLocation };
                        }
                        var argCloseResult = this.tryParseArgumentClose(openingBracePosition);
                        if (argCloseResult.err) {
                            return argCloseResult;
                        }
                        var location_1 = createLocation(openingBracePosition, this.clonePosition());
                        if (styleAndLocation && startsWith(styleAndLocation === null || styleAndLocation === void 0 ? void 0 : styleAndLocation.style, "::", 0)) {
                            var skeleton = trimStart(styleAndLocation.style.slice(2));
                            if (argType === "number") {
                                var result = this.parseNumberSkeletonFromString(skeleton, styleAndLocation.styleLocation);
                                if (result.err) {
                                    return result;
                                }
                                return {
                                    val: { type: types_1.TYPE.number, value, location: location_1, style: result.val },
                                    err: null
                                };
                            }
                            else {
                                if (skeleton.length === 0) {
                                    return this.error(error_1.ErrorKind.EXPECT_DATE_TIME_SKELETON, location_1);
                                }
                                var dateTimePattern = skeleton;
                                if (this.locale) {
                                    dateTimePattern = (0, date_time_pattern_generator_1.getBestPattern)(skeleton, this.locale);
                                }
                                var style = {
                                    type: types_1.SKELETON_TYPE.dateTime,
                                    pattern: dateTimePattern,
                                    location: styleAndLocation.styleLocation,
                                    parsedOptions: this.shouldParseSkeletons ? (0, icu_skeleton_parser_1.parseDateTimeSkeleton)(dateTimePattern) : {}
                                };
                                var type = argType === "date" ? types_1.TYPE.date : types_1.TYPE.time;
                                return {
                                    val: { type, value, location: location_1, style },
                                    err: null
                                };
                            }
                        }
                        return {
                            val: {
                                type: argType === "number" ? types_1.TYPE.number : argType === "date" ? types_1.TYPE.date : types_1.TYPE.time,
                                value,
                                location: location_1,
                                style: (_a2 = styleAndLocation === null || styleAndLocation === void 0 ? void 0 : styleAndLocation.style) !== null && _a2 !== void 0 ? _a2 : null
                            },
                            err: null
                        };
                    }
                    case "plural":
                    case "selectordinal":
                    case "select": {
                        var typeEndPosition_1 = this.clonePosition();
                        this.bumpSpace();
                        if (!this.bumpIf(",")) {
                            return this.error(error_1.ErrorKind.EXPECT_SELECT_ARGUMENT_OPTIONS, createLocation(typeEndPosition_1, tslib_1.__assign({}, typeEndPosition_1)));
                        }
                        this.bumpSpace();
                        var identifierAndLocation = this.parseIdentifierIfPossible();
                        var pluralOffset = 0;
                        if (argType !== "select" && identifierAndLocation.value === "offset") {
                            if (!this.bumpIf(":")) {
                                return this.error(error_1.ErrorKind.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, createLocation(this.clonePosition(), this.clonePosition()));
                            }
                            this.bumpSpace();
                            var result = this.tryParseDecimalInteger(error_1.ErrorKind.EXPECT_PLURAL_ARGUMENT_OFFSET_VALUE, error_1.ErrorKind.INVALID_PLURAL_ARGUMENT_OFFSET_VALUE);
                            if (result.err) {
                                return result;
                            }
                            this.bumpSpace();
                            identifierAndLocation = this.parseIdentifierIfPossible();
                            pluralOffset = result.val;
                        }
                        var optionsResult = this.tryParsePluralOrSelectOptions(nestingLevel, argType, expectingCloseTag, identifierAndLocation);
                        if (optionsResult.err) {
                            return optionsResult;
                        }
                        var argCloseResult = this.tryParseArgumentClose(openingBracePosition);
                        if (argCloseResult.err) {
                            return argCloseResult;
                        }
                        var location_2 = createLocation(openingBracePosition, this.clonePosition());
                        if (argType === "select") {
                            return {
                                val: {
                                    type: types_1.TYPE.select,
                                    value,
                                    options: fromEntries(optionsResult.val),
                                    location: location_2
                                },
                                err: null
                            };
                        }
                        else {
                            return {
                                val: {
                                    type: types_1.TYPE.plural,
                                    value,
                                    options: fromEntries(optionsResult.val),
                                    offset: pluralOffset,
                                    pluralType: argType === "plural" ? "cardinal" : "ordinal",
                                    location: location_2
                                },
                                err: null
                            };
                        }
                    }
                    default:
                        return this.error(error_1.ErrorKind.INVALID_ARGUMENT_TYPE, createLocation(typeStartPosition, typeEndPosition));
                }
            };
            Parser2.prototype.tryParseArgumentClose = function (openingBracePosition) {
                if (this.isEOF() || this.char() !== 125) {
                    return this.error(error_1.ErrorKind.EXPECT_ARGUMENT_CLOSING_BRACE, createLocation(openingBracePosition, this.clonePosition()));
                }
                this.bump();
                return { val: true, err: null };
            };
            Parser2.prototype.parseSimpleArgStyleIfPossible = function () {
                var nestedBraces = 0;
                var startPosition = this.clonePosition();
                while (!this.isEOF()) {
                    var ch = this.char();
                    switch (ch) {
                        case 39: {
                            this.bump();
                            var apostrophePosition = this.clonePosition();
                            if (!this.bumpUntil("'")) {
                                return this.error(error_1.ErrorKind.UNCLOSED_QUOTE_IN_ARGUMENT_STYLE, createLocation(apostrophePosition, this.clonePosition()));
                            }
                            this.bump();
                            break;
                        }
                        case 123: {
                            nestedBraces += 1;
                            this.bump();
                            break;
                        }
                        case 125: {
                            if (nestedBraces > 0) {
                                nestedBraces -= 1;
                            }
                            else {
                                return {
                                    val: this.message.slice(startPosition.offset, this.offset()),
                                    err: null
                                };
                            }
                            break;
                        }
                        default:
                            this.bump();
                            break;
                    }
                }
                return {
                    val: this.message.slice(startPosition.offset, this.offset()),
                    err: null
                };
            };
            Parser2.prototype.parseNumberSkeletonFromString = function (skeleton, location) {
                var tokens = [];
                try {
                    tokens = (0, icu_skeleton_parser_1.parseNumberSkeletonFromString)(skeleton);
                }
                catch (e2) {
                    return this.error(error_1.ErrorKind.INVALID_NUMBER_SKELETON, location);
                }
                return {
                    val: {
                        type: types_1.SKELETON_TYPE.number,
                        tokens,
                        location,
                        parsedOptions: this.shouldParseSkeletons ? (0, icu_skeleton_parser_1.parseNumberSkeleton)(tokens) : {}
                    },
                    err: null
                };
            };
            Parser2.prototype.tryParsePluralOrSelectOptions = function (nestingLevel, parentArgType, expectCloseTag, parsedFirstIdentifier) {
                var _a2;
                var hasOtherClause = false;
                var options = [];
                var parsedSelectors = /* @__PURE__ */ new Set();
                var selector = parsedFirstIdentifier.value, selectorLocation = parsedFirstIdentifier.location;
                while (true) {
                    if (selector.length === 0) {
                        var startPosition = this.clonePosition();
                        if (parentArgType !== "select" && this.bumpIf("=")) {
                            var result = this.tryParseDecimalInteger(error_1.ErrorKind.EXPECT_PLURAL_ARGUMENT_SELECTOR, error_1.ErrorKind.INVALID_PLURAL_ARGUMENT_SELECTOR);
                            if (result.err) {
                                return result;
                            }
                            selectorLocation = createLocation(startPosition, this.clonePosition());
                            selector = this.message.slice(startPosition.offset, this.offset());
                        }
                        else {
                            break;
                        }
                    }
                    if (parsedSelectors.has(selector)) {
                        return this.error(parentArgType === "select" ? error_1.ErrorKind.DUPLICATE_SELECT_ARGUMENT_SELECTOR : error_1.ErrorKind.DUPLICATE_PLURAL_ARGUMENT_SELECTOR, selectorLocation);
                    }
                    if (selector === "other") {
                        hasOtherClause = true;
                    }
                    this.bumpSpace();
                    var openingBracePosition = this.clonePosition();
                    if (!this.bumpIf("{")) {
                        return this.error(parentArgType === "select" ? error_1.ErrorKind.EXPECT_SELECT_ARGUMENT_SELECTOR_FRAGMENT : error_1.ErrorKind.EXPECT_PLURAL_ARGUMENT_SELECTOR_FRAGMENT, createLocation(this.clonePosition(), this.clonePosition()));
                    }
                    var fragmentResult = this.parseMessage(nestingLevel + 1, parentArgType, expectCloseTag);
                    if (fragmentResult.err) {
                        return fragmentResult;
                    }
                    var argCloseResult = this.tryParseArgumentClose(openingBracePosition);
                    if (argCloseResult.err) {
                        return argCloseResult;
                    }
                    options.push([
                        selector,
                        {
                            value: fragmentResult.val,
                            location: createLocation(openingBracePosition, this.clonePosition())
                        }
                    ]);
                    parsedSelectors.add(selector);
                    this.bumpSpace();
                    _a2 = this.parseIdentifierIfPossible(), selector = _a2.value, selectorLocation = _a2.location;
                }
                if (options.length === 0) {
                    return this.error(parentArgType === "select" ? error_1.ErrorKind.EXPECT_SELECT_ARGUMENT_SELECTOR : error_1.ErrorKind.EXPECT_PLURAL_ARGUMENT_SELECTOR, createLocation(this.clonePosition(), this.clonePosition()));
                }
                if (this.requiresOtherClause && !hasOtherClause) {
                    return this.error(error_1.ErrorKind.MISSING_OTHER_CLAUSE, createLocation(this.clonePosition(), this.clonePosition()));
                }
                return { val: options, err: null };
            };
            Parser2.prototype.tryParseDecimalInteger = function (expectNumberError, invalidNumberError) {
                var sign = 1;
                var startingPosition = this.clonePosition();
                if (this.bumpIf("+")) {
                }
                else if (this.bumpIf("-")) {
                    sign = -1;
                }
                var hasDigits = false;
                var decimal = 0;
                while (!this.isEOF()) {
                    var ch = this.char();
                    if (ch >= 48 && ch <= 57) {
                        hasDigits = true;
                        decimal = decimal * 10 + (ch - 48);
                        this.bump();
                    }
                    else {
                        break;
                    }
                }
                var location = createLocation(startingPosition, this.clonePosition());
                if (!hasDigits) {
                    return this.error(expectNumberError, location);
                }
                decimal *= sign;
                if (!isSafeInteger(decimal)) {
                    return this.error(invalidNumberError, location);
                }
                return { val: decimal, err: null };
            };
            Parser2.prototype.offset = function () {
                return this.position.offset;
            };
            Parser2.prototype.isEOF = function () {
                return this.offset() === this.message.length;
            };
            Parser2.prototype.clonePosition = function () {
                return {
                    offset: this.position.offset,
                    line: this.position.line,
                    column: this.position.column
                };
            };
            Parser2.prototype.char = function () {
                var offset = this.position.offset;
                if (offset >= this.message.length) {
                    throw Error("out of bound");
                }
                var code = codePointAt(this.message, offset);
                if (code === void 0) {
                    throw Error("Offset ".concat(offset, " is at invalid UTF-16 code unit boundary"));
                }
                return code;
            };
            Parser2.prototype.error = function (kind, location) {
                return {
                    val: null,
                    err: {
                        kind,
                        message: this.message,
                        location
                    }
                };
            };
            Parser2.prototype.bump = function () {
                if (this.isEOF()) {
                    return;
                }
                var code = this.char();
                if (code === 10) {
                    this.position.line += 1;
                    this.position.column = 1;
                    this.position.offset += 1;
                }
                else {
                    this.position.column += 1;
                    this.position.offset += code < 65536 ? 1 : 2;
                }
            };
            Parser2.prototype.bumpIf = function (prefix) {
                if (startsWith(this.message, prefix, this.offset())) {
                    for (var i2 = 0; i2 < prefix.length; i2++) {
                        this.bump();
                    }
                    return true;
                }
                return false;
            };
            Parser2.prototype.bumpUntil = function (pattern) {
                var currentOffset = this.offset();
                var index = this.message.indexOf(pattern, currentOffset);
                if (index >= 0) {
                    this.bumpTo(index);
                    return true;
                }
                else {
                    this.bumpTo(this.message.length);
                    return false;
                }
            };
            Parser2.prototype.bumpTo = function (targetOffset) {
                if (this.offset() > targetOffset) {
                    throw Error("targetOffset ".concat(targetOffset, " must be greater than or equal to the current offset ").concat(this.offset()));
                }
                targetOffset = Math.min(targetOffset, this.message.length);
                while (true) {
                    var offset = this.offset();
                    if (offset === targetOffset) {
                        break;
                    }
                    if (offset > targetOffset) {
                        throw Error("targetOffset ".concat(targetOffset, " is at invalid UTF-16 code unit boundary"));
                    }
                    this.bump();
                    if (this.isEOF()) {
                        break;
                    }
                }
            };
            Parser2.prototype.bumpSpace = function () {
                while (!this.isEOF() && _isWhiteSpace(this.char())) {
                    this.bump();
                }
            };
            Parser2.prototype.peek = function () {
                if (this.isEOF()) {
                    return null;
                }
                var code = this.char();
                var offset = this.offset();
                var nextCode = this.message.charCodeAt(offset + (code >= 65536 ? 2 : 1));
                return nextCode !== null && nextCode !== void 0 ? nextCode : null;
            };
            return Parser2;
        })());
        exports.Parser = Parser;
        function _isAlpha(codepoint) {
            return codepoint >= 97 && codepoint <= 122 || codepoint >= 65 && codepoint <= 90;
        }
        function _isAlphaOrSlash(codepoint) {
            return _isAlpha(codepoint) || codepoint === 47;
        }
        function _isPotentialElementNameChar(c2) {
            return c2 === 45 || c2 === 46 || c2 >= 48 && c2 <= 57 || c2 === 95 || c2 >= 97 && c2 <= 122 || c2 >= 65 && c2 <= 90 || c2 == 183 || c2 >= 192 && c2 <= 214 || c2 >= 216 && c2 <= 246 || c2 >= 248 && c2 <= 893 || c2 >= 895 && c2 <= 8191 || c2 >= 8204 && c2 <= 8205 || c2 >= 8255 && c2 <= 8256 || c2 >= 8304 && c2 <= 8591 || c2 >= 11264 && c2 <= 12271 || c2 >= 12289 && c2 <= 55295 || c2 >= 63744 && c2 <= 64975 || c2 >= 65008 && c2 <= 65533 || c2 >= 65536 && c2 <= 983039;
        }
        function _isWhiteSpace(c2) {
            return c2 >= 9 && c2 <= 13 || c2 === 32 || c2 === 133 || c2 >= 8206 && c2 <= 8207 || c2 === 8232 || c2 === 8233;
        }
        function _isPatternSyntax(c2) {
            return c2 >= 33 && c2 <= 35 || c2 === 36 || c2 >= 37 && c2 <= 39 || c2 === 40 || c2 === 41 || c2 === 42 || c2 === 43 || c2 === 44 || c2 === 45 || c2 >= 46 && c2 <= 47 || c2 >= 58 && c2 <= 59 || c2 >= 60 && c2 <= 62 || c2 >= 63 && c2 <= 64 || c2 === 91 || c2 === 92 || c2 === 93 || c2 === 94 || c2 === 96 || c2 === 123 || c2 === 124 || c2 === 125 || c2 === 126 || c2 === 161 || c2 >= 162 && c2 <= 165 || c2 === 166 || c2 === 167 || c2 === 169 || c2 === 171 || c2 === 172 || c2 === 174 || c2 === 176 || c2 === 177 || c2 === 182 || c2 === 187 || c2 === 191 || c2 === 215 || c2 === 247 || c2 >= 8208 && c2 <= 8213 || c2 >= 8214 && c2 <= 8215 || c2 === 8216 || c2 === 8217 || c2 === 8218 || c2 >= 8219 && c2 <= 8220 || c2 === 8221 || c2 === 8222 || c2 === 8223 || c2 >= 8224 && c2 <= 8231 || c2 >= 8240 && c2 <= 8248 || c2 === 8249 || c2 === 8250 || c2 >= 8251 && c2 <= 8254 || c2 >= 8257 && c2 <= 8259 || c2 === 8260 || c2 === 8261 || c2 === 8262 || c2 >= 8263 && c2 <= 8273 || c2 === 8274 || c2 === 8275 || c2 >= 8277 && c2 <= 8286 || c2 >= 8592 && c2 <= 8596 || c2 >= 8597 && c2 <= 8601 || c2 >= 8602 && c2 <= 8603 || c2 >= 8604 && c2 <= 8607 || c2 === 8608 || c2 >= 8609 && c2 <= 8610 || c2 === 8611 || c2 >= 8612 && c2 <= 8613 || c2 === 8614 || c2 >= 8615 && c2 <= 8621 || c2 === 8622 || c2 >= 8623 && c2 <= 8653 || c2 >= 8654 && c2 <= 8655 || c2 >= 8656 && c2 <= 8657 || c2 === 8658 || c2 === 8659 || c2 === 8660 || c2 >= 8661 && c2 <= 8691 || c2 >= 8692 && c2 <= 8959 || c2 >= 8960 && c2 <= 8967 || c2 === 8968 || c2 === 8969 || c2 === 8970 || c2 === 8971 || c2 >= 8972 && c2 <= 8991 || c2 >= 8992 && c2 <= 8993 || c2 >= 8994 && c2 <= 9e3 || c2 === 9001 || c2 === 9002 || c2 >= 9003 && c2 <= 9083 || c2 === 9084 || c2 >= 9085 && c2 <= 9114 || c2 >= 9115 && c2 <= 9139 || c2 >= 9140 && c2 <= 9179 || c2 >= 9180 && c2 <= 9185 || c2 >= 9186 && c2 <= 9254 || c2 >= 9255 && c2 <= 9279 || c2 >= 9280 && c2 <= 9290 || c2 >= 9291 && c2 <= 9311 || c2 >= 9472 && c2 <= 9654 || c2 === 9655 || c2 >= 9656 && c2 <= 9664 || c2 === 9665 || c2 >= 9666 && c2 <= 9719 || c2 >= 9720 && c2 <= 9727 || c2 >= 9728 && c2 <= 9838 || c2 === 9839 || c2 >= 9840 && c2 <= 10087 || c2 === 10088 || c2 === 10089 || c2 === 10090 || c2 === 10091 || c2 === 10092 || c2 === 10093 || c2 === 10094 || c2 === 10095 || c2 === 10096 || c2 === 10097 || c2 === 10098 || c2 === 10099 || c2 === 10100 || c2 === 10101 || c2 >= 10132 && c2 <= 10175 || c2 >= 10176 && c2 <= 10180 || c2 === 10181 || c2 === 10182 || c2 >= 10183 && c2 <= 10213 || c2 === 10214 || c2 === 10215 || c2 === 10216 || c2 === 10217 || c2 === 10218 || c2 === 10219 || c2 === 10220 || c2 === 10221 || c2 === 10222 || c2 === 10223 || c2 >= 10224 && c2 <= 10239 || c2 >= 10240 && c2 <= 10495 || c2 >= 10496 && c2 <= 10626 || c2 === 10627 || c2 === 10628 || c2 === 10629 || c2 === 10630 || c2 === 10631 || c2 === 10632 || c2 === 10633 || c2 === 10634 || c2 === 10635 || c2 === 10636 || c2 === 10637 || c2 === 10638 || c2 === 10639 || c2 === 10640 || c2 === 10641 || c2 === 10642 || c2 === 10643 || c2 === 10644 || c2 === 10645 || c2 === 10646 || c2 === 10647 || c2 === 10648 || c2 >= 10649 && c2 <= 10711 || c2 === 10712 || c2 === 10713 || c2 === 10714 || c2 === 10715 || c2 >= 10716 && c2 <= 10747 || c2 === 10748 || c2 === 10749 || c2 >= 10750 && c2 <= 11007 || c2 >= 11008 && c2 <= 11055 || c2 >= 11056 && c2 <= 11076 || c2 >= 11077 && c2 <= 11078 || c2 >= 11079 && c2 <= 11084 || c2 >= 11085 && c2 <= 11123 || c2 >= 11124 && c2 <= 11125 || c2 >= 11126 && c2 <= 11157 || c2 === 11158 || c2 >= 11159 && c2 <= 11263 || c2 >= 11776 && c2 <= 11777 || c2 === 11778 || c2 === 11779 || c2 === 11780 || c2 === 11781 || c2 >= 11782 && c2 <= 11784 || c2 === 11785 || c2 === 11786 || c2 === 11787 || c2 === 11788 || c2 === 11789 || c2 >= 11790 && c2 <= 11798 || c2 === 11799 || c2 >= 11800 && c2 <= 11801 || c2 === 11802 || c2 === 11803 || c2 === 11804 || c2 === 11805 || c2 >= 11806 && c2 <= 11807 || c2 === 11808 || c2 === 11809 || c2 === 11810 || c2 === 11811 || c2 === 11812 || c2 === 11813 || c2 === 11814 || c2 === 11815 || c2 === 11816 || c2 === 11817 || c2 >= 11818 && c2 <= 11822 || c2 === 11823 || c2 >= 11824 && c2 <= 11833 || c2 >= 11834 && c2 <= 11835 || c2 >= 11836 && c2 <= 11839 || c2 === 11840 || c2 === 11841 || c2 === 11842 || c2 >= 11843 && c2 <= 11855 || c2 >= 11856 && c2 <= 11857 || c2 === 11858 || c2 >= 11859 && c2 <= 11903 || c2 >= 12289 && c2 <= 12291 || c2 === 12296 || c2 === 12297 || c2 === 12298 || c2 === 12299 || c2 === 12300 || c2 === 12301 || c2 === 12302 || c2 === 12303 || c2 === 12304 || c2 === 12305 || c2 >= 12306 && c2 <= 12307 || c2 === 12308 || c2 === 12309 || c2 === 12310 || c2 === 12311 || c2 === 12312 || c2 === 12313 || c2 === 12314 || c2 === 12315 || c2 === 12316 || c2 === 12317 || c2 >= 12318 && c2 <= 12319 || c2 === 12320 || c2 === 12336 || c2 === 64830 || c2 === 64831 || c2 >= 65093 && c2 <= 65094;
        }
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/manipulator.js
var require_manipulator = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/manipulator.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.hoistSelectors = hoistSelectors;
        exports.isStructurallySame = isStructurallySame;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var types_1 = require_types();
        function cloneDeep(obj) {
            if (Array.isArray(obj)) {
                return tslib_1.__spreadArray([], obj.map(cloneDeep), true);
            }
            if (obj !== null && typeof obj === "object") {
                return Object.keys(obj).reduce(function (cloned, k) {
                    cloned[k] = cloneDeep(obj[k]);
                    return cloned;
                }, {});
            }
            return obj;
        }
        function hoistPluralOrSelectElement(ast, el, positionToInject) {
            var cloned = cloneDeep(el);
            var options = cloned.options;
            cloned.options = Object.keys(options).reduce(function (all, k) {
                var newValue = hoistSelectors(tslib_1.__spreadArray(tslib_1.__spreadArray(tslib_1.__spreadArray([], ast.slice(0, positionToInject), true), options[k].value, true), ast.slice(positionToInject + 1), true));
                all[k] = {
                    value: newValue
                };
                return all;
            }, {});
            return cloned;
        }
        function isPluralOrSelectElement(el) {
            return (0, types_1.isPluralElement)(el) || (0, types_1.isSelectElement)(el);
        }
        function findPluralOrSelectElement(ast) {
            return !!ast.find(function (el) {
                if (isPluralOrSelectElement(el)) {
                    return true;
                }
                if ((0, types_1.isTagElement)(el)) {
                    return findPluralOrSelectElement(el.children);
                }
                return false;
            });
        }
        function hoistSelectors(ast) {
            for (var i2 = 0; i2 < ast.length; i2++) {
                var el = ast[i2];
                if (isPluralOrSelectElement(el)) {
                    return [hoistPluralOrSelectElement(ast, el, i2)];
                }
                if ((0, types_1.isTagElement)(el) && findPluralOrSelectElement([el])) {
                    throw new Error("Cannot hoist plural/select within a tag element. Please put the tag element inside each plural/select option");
                }
            }
            return ast;
        }
        function collectVariables(ast, vars) {
            if (vars === void 0) {
                vars = /* @__PURE__ */ new Map();
            }
            ast.forEach(function (el) {
                if ((0, types_1.isArgumentElement)(el) || (0, types_1.isDateElement)(el) || (0, types_1.isTimeElement)(el) || (0, types_1.isNumberElement)(el)) {
                    if (el.value in vars && vars.get(el.value) !== el.type) {
                        throw new Error("Variable ".concat(el.value, " has conflicting types"));
                    }
                    vars.set(el.value, el.type);
                }
                if ((0, types_1.isPluralElement)(el) || (0, types_1.isSelectElement)(el)) {
                    vars.set(el.value, el.type);
                    Object.keys(el.options).forEach(function (k) {
                        collectVariables(el.options[k].value, vars);
                    });
                }
                if ((0, types_1.isTagElement)(el)) {
                    vars.set(el.value, el.type);
                    collectVariables(el.children, vars);
                }
            });
        }
        function isStructurallySame(a2, b) {
            var aVars = /* @__PURE__ */ new Map();
            var bVars = /* @__PURE__ */ new Map();
            collectVariables(a2, aVars);
            collectVariables(b, bVars);
            if (aVars.size !== bVars.size) {
                return {
                    success: false,
                    error: new Error("Different number of variables: [".concat(Array.from(aVars.keys()).join(", "), "] vs [").concat(Array.from(bVars.keys()).join(", "), "]"))
                };
            }
            return Array.from(aVars.entries()).reduce(function (result, _a) {
                var key = _a[0], type = _a[1];
                if (!result.success) {
                    return result;
                }
                var bType = bVars.get(key);
                if (bType == null) {
                    return {
                        success: false,
                        error: new Error("Missing variable ".concat(key, " in message"))
                    };
                }
                if (bType !== type) {
                    return {
                        success: false,
                        error: new Error("Variable ".concat(key, " has conflicting types: ").concat(types_1.TYPE[type], " vs ").concat(types_1.TYPE[bType]))
                    };
                }
                return result;
            }, { success: true });
        }
    }
});
// ../../../node_modules/@formatjs/icu-messageformat-parser/index.js
var require_icu_messageformat_parser = __commonJS({
    "../../../node_modules/@formatjs/icu-messageformat-parser/index.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.isStructurallySame = exports._Parser = void 0;
        exports.parse = parse;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var error_1 = require_error();
        var parser_1 = require_parser();
        var types_1 = require_types();
        function pruneLocation(els) {
            els.forEach(function (el) {
                delete el.location;
                if ((0, types_1.isSelectElement)(el) || (0, types_1.isPluralElement)(el)) {
                    for (var k in el.options) {
                        delete el.options[k].location;
                        pruneLocation(el.options[k].value);
                    }
                }
                else if ((0, types_1.isNumberElement)(el) && (0, types_1.isNumberSkeleton)(el.style)) {
                    delete el.style.location;
                }
                else if (((0, types_1.isDateElement)(el) || (0, types_1.isTimeElement)(el)) && (0, types_1.isDateTimeSkeleton)(el.style)) {
                    delete el.style.location;
                }
                else if ((0, types_1.isTagElement)(el)) {
                    pruneLocation(el.children);
                }
            });
        }
        function parse(message, opts) {
            if (opts === void 0) {
                opts = {};
            }
            opts = tslib_1.__assign({ shouldParseSkeletons: true, requiresOtherClause: true }, opts);
            var result = new parser_1.Parser(message, opts).parse();
            if (result.err) {
                var error = SyntaxError(error_1.ErrorKind[result.err.kind]);
                error.location = result.err.location;
                error.originalMessage = result.err.message;
                throw error;
            }
            if (!(opts === null || opts === void 0 ? void 0 : opts.captureLocation)) {
                pruneLocation(result.val);
            }
            return result.val;
        }
        tslib_1.__exportStar(require_types(), exports);
        exports._Parser = parser_1.Parser;
        var manipulator_1 = require_manipulator();
        Object.defineProperty(exports, "isStructurallySame", { enumerable: true, get: function () {
                return manipulator_1.isStructurallySame;
            } });
    }
});
// ../../../node_modules/intl-messageformat/src/error.js
var require_error2 = __commonJS({
    "../../../node_modules/intl-messageformat/src/error.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.MissingValueError = exports.InvalidValueTypeError = exports.InvalidValueError = exports.FormatError = exports.ErrorCode = void 0;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var ErrorCode;
        (function (ErrorCode2) {
            ErrorCode2["MISSING_VALUE"] = "MISSING_VALUE";
            ErrorCode2["INVALID_VALUE"] = "INVALID_VALUE";
            ErrorCode2["MISSING_INTL_API"] = "MISSING_INTL_API";
        })(ErrorCode || (exports.ErrorCode = ErrorCode = {}));
        var FormatError = (
        /** @class */
        (function (_super) {
            tslib_1.__extends(FormatError2, _super);
            function FormatError2(msg, code, originalMessage) {
                var _this = _super.call(this, msg) || this;
                _this.code = code;
                _this.originalMessage = originalMessage;
                return _this;
            }
            FormatError2.prototype.toString = function () {
                return "[formatjs Error: ".concat(this.code, "] ").concat(this.message);
            };
            return FormatError2;
        })(Error));
        exports.FormatError = FormatError;
        var InvalidValueError = (
        /** @class */
        (function (_super) {
            tslib_1.__extends(InvalidValueError2, _super);
            function InvalidValueError2(variableId, value, options, originalMessage) {
                return _super.call(this, 'Invalid values for "'.concat(variableId, '": "').concat(value, '". Options are "').concat(Object.keys(options).join('", "'), '"'), ErrorCode.INVALID_VALUE, originalMessage) || this;
            }
            return InvalidValueError2;
        })(FormatError));
        exports.InvalidValueError = InvalidValueError;
        var InvalidValueTypeError = (
        /** @class */
        (function (_super) {
            tslib_1.__extends(InvalidValueTypeError2, _super);
            function InvalidValueTypeError2(value, type, originalMessage) {
                return _super.call(this, 'Value for "'.concat(value, '" must be of type ').concat(type), ErrorCode.INVALID_VALUE, originalMessage) || this;
            }
            return InvalidValueTypeError2;
        })(FormatError));
        exports.InvalidValueTypeError = InvalidValueTypeError;
        var MissingValueError = (
        /** @class */
        (function (_super) {
            tslib_1.__extends(MissingValueError2, _super);
            function MissingValueError2(variableId, originalMessage) {
                return _super.call(this, 'The intl string context variable "'.concat(variableId, '" was not provided to the string "').concat(originalMessage, '"'), ErrorCode.MISSING_VALUE, originalMessage) || this;
            }
            return MissingValueError2;
        })(FormatError));
        exports.MissingValueError = MissingValueError;
    }
});
// ../../../node_modules/intl-messageformat/src/formatters.js
var require_formatters = __commonJS({
    "../../../node_modules/intl-messageformat/src/formatters.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.PART_TYPE = void 0;
        exports.isFormatXMLElementFn = isFormatXMLElementFn;
        exports.formatToParts = formatToParts;
        var icu_messageformat_parser_1 = require_icu_messageformat_parser();
        var error_1 = require_error2();
        var PART_TYPE;
        (function (PART_TYPE2) {
            PART_TYPE2[PART_TYPE2["literal"] = 0] = "literal";
            PART_TYPE2[PART_TYPE2["object"] = 1] = "object";
        })(PART_TYPE || (exports.PART_TYPE = PART_TYPE = {}));
        function mergeLiteral(parts) {
            if (parts.length < 2) {
                return parts;
            }
            return parts.reduce(function (all, part) {
                var lastPart = all[all.length - 1];
                if (!lastPart || lastPart.type !== PART_TYPE.literal || part.type !== PART_TYPE.literal) {
                    all.push(part);
                }
                else {
                    lastPart.value += part.value;
                }
                return all;
            }, []);
        }
        function isFormatXMLElementFn(el) {
            return typeof el === "function";
        }
        function formatToParts(els, locales, formatters, formats, values, currentPluralValue, originalMessage) {
            if (els.length === 1 && (0, icu_messageformat_parser_1.isLiteralElement)(els[0])) {
                return [
                    {
                        type: PART_TYPE.literal,
                        value: els[0].value
                    }
                ];
            }
            var result = [];
            for (var _i = 0, els_1 = els; _i < els_1.length; _i++) {
                var el = els_1[_i];
                if ((0, icu_messageformat_parser_1.isLiteralElement)(el)) {
                    result.push({
                        type: PART_TYPE.literal,
                        value: el.value
                    });
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isPoundElement)(el)) {
                    if (typeof currentPluralValue === "number") {
                        result.push({
                            type: PART_TYPE.literal,
                            value: formatters.getNumberFormat(locales).format(currentPluralValue)
                        });
                    }
                    continue;
                }
                var varName = el.value;
                if (!(values && varName in values)) {
                    throw new error_1.MissingValueError(varName, originalMessage);
                }
                var value = values[varName];
                if ((0, icu_messageformat_parser_1.isArgumentElement)(el)) {
                    if (!value || typeof value === "string" || typeof value === "number") {
                        value = typeof value === "string" || typeof value === "number" ? String(value) : "";
                    }
                    result.push({
                        type: typeof value === "string" ? PART_TYPE.literal : PART_TYPE.object,
                        value
                    });
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isDateElement)(el)) {
                    var style = typeof el.style === "string" ? formats.date[el.style] : (0, icu_messageformat_parser_1.isDateTimeSkeleton)(el.style) ? el.style.parsedOptions : void 0;
                    result.push({
                        type: PART_TYPE.literal,
                        value: formatters.getDateTimeFormat(locales, style).format(value)
                    });
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isTimeElement)(el)) {
                    var style = typeof el.style === "string" ? formats.time[el.style] : (0, icu_messageformat_parser_1.isDateTimeSkeleton)(el.style) ? el.style.parsedOptions : formats.time.medium;
                    result.push({
                        type: PART_TYPE.literal,
                        value: formatters.getDateTimeFormat(locales, style).format(value)
                    });
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isNumberElement)(el)) {
                    var style = typeof el.style === "string" ? formats.number[el.style] : (0, icu_messageformat_parser_1.isNumberSkeleton)(el.style) ? el.style.parsedOptions : void 0;
                    if (style && style.scale) {
                        value = value * (style.scale || 1);
                    }
                    result.push({
                        type: PART_TYPE.literal,
                        value: formatters.getNumberFormat(locales, style).format(value)
                    });
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isTagElement)(el)) {
                    var children = el.children, value_1 = el.value;
                    var formatFn = values[value_1];
                    if (!isFormatXMLElementFn(formatFn)) {
                        throw new error_1.InvalidValueTypeError(value_1, "function", originalMessage);
                    }
                    var parts = formatToParts(children, locales, formatters, formats, values, currentPluralValue);
                    var chunks = formatFn(parts.map(function (p) {
                        return p.value;
                    }));
                    if (!Array.isArray(chunks)) {
                        chunks = [chunks];
                    }
                    result.push.apply(result, chunks.map(function (c2) {
                        return {
                            type: typeof c2 === "string" ? PART_TYPE.literal : PART_TYPE.object,
                            value: c2
                        };
                    }));
                }
                if ((0, icu_messageformat_parser_1.isSelectElement)(el)) {
                    var opt = el.options[value] || el.options.other;
                    if (!opt) {
                        throw new error_1.InvalidValueError(el.value, value, Object.keys(el.options), originalMessage);
                    }
                    result.push.apply(result, formatToParts(opt.value, locales, formatters, formats, values));
                    continue;
                }
                if ((0, icu_messageformat_parser_1.isPluralElement)(el)) {
                    var opt = el.options["=".concat(value)];
                    if (!opt) {
                        if (!Intl.PluralRules) {
                            throw new error_1.FormatError('Intl.PluralRules is not available in this environment.\nTry polyfilling it using "@formatjs/intl-pluralrules"\n', error_1.ErrorCode.MISSING_INTL_API, originalMessage);
                        }
                        var rule = formatters.getPluralRules(locales, { type: el.pluralType }).select(value - (el.offset || 0));
                        opt = el.options[rule] || el.options.other;
                    }
                    if (!opt) {
                        throw new error_1.InvalidValueError(el.value, value, Object.keys(el.options), originalMessage);
                    }
                    result.push.apply(result, formatToParts(opt.value, locales, formatters, formats, values, value - (el.offset || 0)));
                    continue;
                }
            }
            return mergeLiteral(result);
        }
    }
});
// ../../../node_modules/intl-messageformat/src/core.js
var require_core = __commonJS({
    "../../../node_modules/intl-messageformat/src/core.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.IntlMessageFormat = void 0;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var fast_memoize_1 = require_fast_memoize();
        var icu_messageformat_parser_1 = require_icu_messageformat_parser();
        var formatters_1 = require_formatters();
        function mergeConfig(c1, c2) {
            if (!c2) {
                return c1;
            }
            return tslib_1.__assign(tslib_1.__assign(tslib_1.__assign({}, c1 || {}), c2 || {}), Object.keys(c1).reduce(function (all, k) {
                all[k] = tslib_1.__assign(tslib_1.__assign({}, c1[k]), c2[k] || {});
                return all;
            }, {}));
        }
        function mergeConfigs(defaultConfig, configs) {
            if (!configs) {
                return defaultConfig;
            }
            return Object.keys(defaultConfig).reduce(function (all, k) {
                all[k] = mergeConfig(defaultConfig[k], configs[k]);
                return all;
            }, tslib_1.__assign({}, defaultConfig));
        }
        function createFastMemoizeCache(store) {
            return {
                create: function () {
                    return {
                        get: function (key) {
                            return store[key];
                        },
                        set: function (key, value) {
                            store[key] = value;
                        }
                    };
                }
            };
        }
        function createDefaultFormatters(cache) {
            if (cache === void 0) {
                cache = {
                    number: {},
                    dateTime: {},
                    pluralRules: {}
                };
            }
            return {
                getNumberFormat: (0, fast_memoize_1.memoize)(function () {
                    var _a;
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    return new ((_a = Intl.NumberFormat).bind.apply(_a, tslib_1.__spreadArray([void 0], args, false)))();
                }, {
                    cache: createFastMemoizeCache(cache.number),
                    strategy: fast_memoize_1.strategies.variadic
                }),
                getDateTimeFormat: (0, fast_memoize_1.memoize)(function () {
                    var _a;
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    return new ((_a = Intl.DateTimeFormat).bind.apply(_a, tslib_1.__spreadArray([void 0], args, false)))();
                }, {
                    cache: createFastMemoizeCache(cache.dateTime),
                    strategy: fast_memoize_1.strategies.variadic
                }),
                getPluralRules: (0, fast_memoize_1.memoize)(function () {
                    var _a;
                    var args = [];
                    for (var _i = 0; _i < arguments.length; _i++) {
                        args[_i] = arguments[_i];
                    }
                    return new ((_a = Intl.PluralRules).bind.apply(_a, tslib_1.__spreadArray([void 0], args, false)))();
                }, {
                    cache: createFastMemoizeCache(cache.pluralRules),
                    strategy: fast_memoize_1.strategies.variadic
                })
            };
        }
        var IntlMessageFormat = (
        /** @class */
        (function () {
            function IntlMessageFormat2(message, locales, overrideFormats, opts) {
                if (locales === void 0) {
                    locales = IntlMessageFormat2.defaultLocale;
                }
                var _this = this;
                this.formatterCache = {
                    number: {},
                    dateTime: {},
                    pluralRules: {}
                };
                this.format = function (values) {
                    var parts = _this.formatToParts(values);
                    if (parts.length === 1) {
                        return parts[0].value;
                    }
                    var result = parts.reduce(function (all, part) {
                        if (!all.length || part.type !== formatters_1.PART_TYPE.literal || typeof all[all.length - 1] !== "string") {
                            all.push(part.value);
                        }
                        else {
                            all[all.length - 1] += part.value;
                        }
                        return all;
                    }, []);
                    if (result.length <= 1) {
                        return result[0] || "";
                    }
                    return result;
                };
                this.formatToParts = function (values) {
                    return (0, formatters_1.formatToParts)(_this.ast, _this.locales, _this.formatters, _this.formats, values, void 0, _this.message);
                };
                this.resolvedOptions = function () {
                    var _a2;
                    return {
                        locale: ((_a2 = _this.resolvedLocale) === null || _a2 === void 0 ? void 0 : _a2.toString()) || Intl.NumberFormat.supportedLocalesOf(_this.locales)[0]
                    };
                };
                this.getAst = function () {
                    return _this.ast;
                };
                this.locales = locales;
                this.resolvedLocale = IntlMessageFormat2.resolveLocale(locales);
                if (typeof message === "string") {
                    this.message = message;
                    if (!IntlMessageFormat2.__parse) {
                        throw new TypeError("IntlMessageFormat.__parse must be set to process `message` of type `string`");
                    }
                    var _a = opts || {}, formatters = _a.formatters, parseOpts = tslib_1.__rest(_a, ["formatters"]);
                    this.ast = IntlMessageFormat2.__parse(message, tslib_1.__assign(tslib_1.__assign({}, parseOpts), { locale: this.resolvedLocale }));
                }
                else {
                    this.ast = message;
                }
                if (!Array.isArray(this.ast)) {
                    throw new TypeError("A message must be provided as a String or AST.");
                }
                this.formats = mergeConfigs(IntlMessageFormat2.formats, overrideFormats);
                this.formatters = opts && opts.formatters || createDefaultFormatters(this.formatterCache);
            }
            Object.defineProperty(IntlMessageFormat2, "defaultLocale", {
                get: function () {
                    if (!IntlMessageFormat2.memoizedDefaultLocale) {
                        IntlMessageFormat2.memoizedDefaultLocale = new Intl.NumberFormat().resolvedOptions().locale;
                    }
                    return IntlMessageFormat2.memoizedDefaultLocale;
                },
                enumerable: false,
                configurable: true
            });
            IntlMessageFormat2.memoizedDefaultLocale = null;
            IntlMessageFormat2.resolveLocale = function (locales) {
                if (typeof Intl.Locale === "undefined") {
                    return;
                }
                var supportedLocales = Intl.NumberFormat.supportedLocalesOf(locales);
                if (supportedLocales.length > 0) {
                    return new Intl.Locale(supportedLocales[0]);
                }
                return new Intl.Locale(typeof locales === "string" ? locales : locales[0]);
            };
            IntlMessageFormat2.__parse = icu_messageformat_parser_1.parse;
            IntlMessageFormat2.formats = {
                number: {
                    integer: {
                        maximumFractionDigits: 0
                    },
                    currency: {
                        style: "currency"
                    },
                    percent: {
                        style: "percent"
                    }
                },
                date: {
                    short: {
                        month: "numeric",
                        day: "numeric",
                        year: "2-digit"
                    },
                    medium: {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    },
                    long: {
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    },
                    full: {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    }
                },
                time: {
                    short: {
                        hour: "numeric",
                        minute: "numeric"
                    },
                    medium: {
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric"
                    },
                    long: {
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                        timeZoneName: "short"
                    },
                    full: {
                        hour: "numeric",
                        minute: "numeric",
                        second: "numeric",
                        timeZoneName: "short"
                    }
                }
            };
            return IntlMessageFormat2;
        })());
        exports.IntlMessageFormat = IntlMessageFormat;
    }
});
// ../../../node_modules/intl-messageformat/index.js
var require_intl_messageformat = __commonJS({
    "../../../node_modules/intl-messageformat/index.js"(exports) {
        "use strict";
        Object.defineProperty(exports, "__esModule", { value: true });
        exports.IntlMessageFormat = void 0;
        var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
        var core_1 = require_core();
        Object.defineProperty(exports, "IntlMessageFormat", { enumerable: true, get: function () {
                return core_1.IntlMessageFormat;
            } });
        tslib_1.__exportStar(require_core(), exports);
        tslib_1.__exportStar(require_error2(), exports);
        tslib_1.__exportStar(require_formatters(), exports);
        exports.default = core_1.IntlMessageFormat;
    }
});
// ../../../node_modules/react/cjs/react.production.js
var require_react_production = __commonJS({
    "../../../node_modules/react/cjs/react.production.js"(exports) {
        "use strict";
        var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
        var REACT_PORTAL_TYPE = Symbol.for("react.portal");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
        var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
        var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
        var REACT_CONTEXT_TYPE = Symbol.for("react.context");
        var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
        var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
        var REACT_MEMO_TYPE = Symbol.for("react.memo");
        var REACT_LAZY_TYPE = Symbol.for("react.lazy");
        var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
        function getIteratorFn(maybeIterable) {
            if (null === maybeIterable || "object" !== typeof maybeIterable)
                return null;
            maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
            return "function" === typeof maybeIterable ? maybeIterable : null;
        }
        var ReactNoopUpdateQueue = {
            isMounted: function () {
                return false;
            },
            enqueueForceUpdate: function () {
            },
            enqueueReplaceState: function () {
            },
            enqueueSetState: function () {
            }
        };
        var assign = Object.assign;
        var emptyObject = {};
        function Component(props, context, updater) {
            this.props = props;
            this.context = context;
            this.refs = emptyObject;
            this.updater = updater || ReactNoopUpdateQueue;
        }
        Component.prototype.isReactComponent = {};
        Component.prototype.setState = function (partialState, callback) {
            if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState)
                throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
            this.updater.enqueueSetState(this, partialState, callback, "setState");
        };
        Component.prototype.forceUpdate = function (callback) {
            this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
        };
        function ComponentDummy() {
        }
        ComponentDummy.prototype = Component.prototype;
        function PureComponent(props, context, updater) {
            this.props = props;
            this.context = context;
            this.refs = emptyObject;
            this.updater = updater || ReactNoopUpdateQueue;
        }
        var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
        pureComponentPrototype.constructor = PureComponent;
        assign(pureComponentPrototype, Component.prototype);
        pureComponentPrototype.isPureReactComponent = true;
        var isArrayImpl = Array.isArray;
        var ReactSharedInternals = { H: null, A: null, T: null, S: null };
        var hasOwnProperty = Object.prototype.hasOwnProperty;
        function ReactElement(type, key, self, source, owner, props) {
            self = props.ref;
            return {
                $$typeof: REACT_ELEMENT_TYPE,
                type,
                key,
                ref: void 0 !== self ? self : null,
                props
            };
        }
        function cloneAndReplaceKey(oldElement, newKey) {
            return ReactElement(oldElement.type, newKey, void 0, void 0, void 0, oldElement.props);
        }
        function isValidElement3(object) {
            return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
        }
        function escape(key) {
            var escaperLookup = { "=": "=0", ":": "=2" };
            return "$" + key.replace(/[=:]/g, function (match) {
                return escaperLookup[match];
            });
        }
        var userProvidedKeyEscapeRegex = /\/+/g;
        function getElementKey(element, index) {
            return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
        }
        function noop$1() {
        }
        function resolveThenable(thenable) {
            switch (thenable.status) {
                case "fulfilled":
                    return thenable.value;
                case "rejected":
                    throw thenable.reason;
                default:
                    switch ("string" === typeof thenable.status ? thenable.then(noop$1, noop$1) : (thenable.status = "pending", thenable.then(function (fulfilledValue) {
                        "pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
                    }, function (error) {
                        "pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
                    })), thenable.status) {
                        case "fulfilled":
                            return thenable.value;
                        case "rejected":
                            throw thenable.reason;
                    }
            }
            throw thenable;
        }
        function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
            var type = typeof children;
            if ("undefined" === type || "boolean" === type)
                children = null;
            var invokeCallback = false;
            if (null === children)
                invokeCallback = true;
            else
                switch (type) {
                    case "bigint":
                    case "string":
                    case "number":
                        invokeCallback = true;
                        break;
                    case "object":
                        switch (children.$$typeof) {
                            case REACT_ELEMENT_TYPE:
                            case REACT_PORTAL_TYPE:
                                invokeCallback = true;
                                break;
                            case REACT_LAZY_TYPE:
                                return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
                        }
                }
            if (invokeCallback)
                return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function (c2) {
                    return c2;
                })) : null != callback && (isValidElement3(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
            invokeCallback = 0;
            var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
            if (isArrayImpl(children))
                for (var i2 = 0; i2 < children.length; i2++)
                    nameSoFar = children[i2], type = nextNamePrefix + getElementKey(nameSoFar, i2), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
            else if (i2 = getIteratorFn(children), "function" === typeof i2)
                for (children = i2.call(children), i2 = 0; !(nameSoFar = children.next()).done;)
                    nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i2++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
            else if ("object" === type) {
                if ("function" === typeof children.then)
                    return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
                array = String(children);
                throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
            }
            return invokeCallback;
        }
        function mapChildren(children, func, context) {
            if (null == children)
                return children;
            var result = [], count = 0;
            mapIntoArray(children, result, "", "", function (child) {
                return func.call(context, child, count++);
            });
            return result;
        }
        function lazyInitializer(payload) {
            if (-1 === payload._status) {
                var ctor = payload._result;
                ctor = ctor();
                ctor.then(function (moduleObject) {
                    if (0 === payload._status || -1 === payload._status)
                        payload._status = 1, payload._result = moduleObject;
                }, function (error) {
                    if (0 === payload._status || -1 === payload._status)
                        payload._status = 2, payload._result = error;
                });
                -1 === payload._status && (payload._status = 0, payload._result = ctor);
            }
            if (1 === payload._status)
                return payload._result.default;
            throw payload._result;
        }
        var reportGlobalError = "function" === typeof reportError ? reportError : function (error) {
            if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
                var event = new window.ErrorEvent("error", {
                    bubbles: true,
                    cancelable: true,
                    message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
                    error
                });
                if (!window.dispatchEvent(event))
                    return;
            }
            else if ("object" === typeof process && "function" === typeof process.emit) {
                process.emit("uncaughtException", error);
                return;
            }
            console.error(error);
        };
        function noop() {
        }
        exports.Children = {
            map: mapChildren,
            forEach: function (children, forEachFunc, forEachContext) {
                mapChildren(children, function () {
                    forEachFunc.apply(this, arguments);
                }, forEachContext);
            },
            count: function (children) {
                var n2 = 0;
                mapChildren(children, function () {
                    n2++;
                });
                return n2;
            },
            toArray: function (children) {
                return mapChildren(children, function (child) {
                    return child;
                }) || [];
            },
            only: function (children) {
                if (!isValidElement3(children))
                    throw Error("React.Children.only expected to receive a single React element child.");
                return children;
            }
        };
        exports.Component = Component;
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.Profiler = REACT_PROFILER_TYPE;
        exports.PureComponent = PureComponent;
        exports.StrictMode = REACT_STRICT_MODE_TYPE;
        exports.Suspense = REACT_SUSPENSE_TYPE;
        exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
        exports.act = function () {
            throw Error("act(...) is not supported in production builds of React.");
        };
        exports.cache = function (fn) {
            return function () {
                return fn.apply(null, arguments);
            };
        };
        exports.cloneElement = function (element, config, children) {
            if (null === element || void 0 === element)
                throw Error("The argument must be a React element, but you passed " + element + ".");
            var props = assign({}, element.props), key = element.key, owner = void 0;
            if (null != config)
                for (propName in void 0 !== config.ref && (owner = void 0), void 0 !== config.key && (key = "" + config.key), config)
                    !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
            var propName = arguments.length - 2;
            if (1 === propName)
                props.children = children;
            else if (1 < propName) {
                for (var childArray = Array(propName), i2 = 0; i2 < propName; i2++)
                    childArray[i2] = arguments[i2 + 2];
                props.children = childArray;
            }
            return ReactElement(element.type, key, void 0, void 0, owner, props);
        };
        exports.createContext = function (defaultValue) {
            defaultValue = {
                $$typeof: REACT_CONTEXT_TYPE,
                _currentValue: defaultValue,
                _currentValue2: defaultValue,
                _threadCount: 0,
                Provider: null,
                Consumer: null
            };
            defaultValue.Provider = defaultValue;
            defaultValue.Consumer = {
                $$typeof: REACT_CONSUMER_TYPE,
                _context: defaultValue
            };
            return defaultValue;
        };
        exports.createElement = function (type, config, children) {
            var propName, props = {}, key = null;
            if (null != config)
                for (propName in void 0 !== config.key && (key = "" + config.key), config)
                    hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
            var childrenLength = arguments.length - 2;
            if (1 === childrenLength)
                props.children = children;
            else if (1 < childrenLength) {
                for (var childArray = Array(childrenLength), i2 = 0; i2 < childrenLength; i2++)
                    childArray[i2] = arguments[i2 + 2];
                props.children = childArray;
            }
            if (type && type.defaultProps)
                for (propName in childrenLength = type.defaultProps, childrenLength)
                    void 0 === props[propName] && (props[propName] = childrenLength[propName]);
            return ReactElement(type, key, void 0, void 0, null, props);
        };
        exports.createRef = function () {
            return { current: null };
        };
        exports.forwardRef = function (render) {
            return { $$typeof: REACT_FORWARD_REF_TYPE, render };
        };
        exports.isValidElement = isValidElement3;
        exports.lazy = function (ctor) {
            return {
                $$typeof: REACT_LAZY_TYPE,
                _payload: { _status: -1, _result: ctor },
                _init: lazyInitializer
            };
        };
        exports.memo = function (type, compare) {
            return {
                $$typeof: REACT_MEMO_TYPE,
                type,
                compare: void 0 === compare ? null : compare
            };
        };
        exports.startTransition = function (scope) {
            var prevTransition = ReactSharedInternals.T, currentTransition = {};
            ReactSharedInternals.T = currentTransition;
            try {
                var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
                null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
                "object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
            }
            catch (error) {
                reportGlobalError(error);
            }
            finally {
                ReactSharedInternals.T = prevTransition;
            }
        };
        exports.unstable_useCacheRefresh = function () {
            return ReactSharedInternals.H.useCacheRefresh();
        };
        exports.use = function (usable) {
            return ReactSharedInternals.H.use(usable);
        };
        exports.useActionState = function (action, initialState, permalink) {
            return ReactSharedInternals.H.useActionState(action, initialState, permalink);
        };
        exports.useCallback = function (callback, deps) {
            return ReactSharedInternals.H.useCallback(callback, deps);
        };
        exports.useContext = function (Context) {
            return ReactSharedInternals.H.useContext(Context);
        };
        exports.useDebugValue = function () {
        };
        exports.useDeferredValue = function (value, initialValue) {
            return ReactSharedInternals.H.useDeferredValue(value, initialValue);
        };
        exports.useEffect = function (create, deps) {
            return ReactSharedInternals.H.useEffect(create, deps);
        };
        exports.useId = function () {
            return ReactSharedInternals.H.useId();
        };
        exports.useImperativeHandle = function (ref, create, deps) {
            return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
        };
        exports.useInsertionEffect = function (create, deps) {
            return ReactSharedInternals.H.useInsertionEffect(create, deps);
        };
        exports.useLayoutEffect = function (create, deps) {
            return ReactSharedInternals.H.useLayoutEffect(create, deps);
        };
        exports.useMemo = function (create, deps) {
            return ReactSharedInternals.H.useMemo(create, deps);
        };
        exports.useOptimistic = function (passthrough, reducer) {
            return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
        };
        exports.useReducer = function (reducer, initialArg, init) {
            return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
        };
        exports.useRef = function (initialValue) {
            return ReactSharedInternals.H.useRef(initialValue);
        };
        exports.useState = function (initialState) {
            return ReactSharedInternals.H.useState(initialState);
        };
        exports.useSyncExternalStore = function (subscribe, getSnapshot, getServerSnapshot) {
            return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
        };
        exports.useTransition = function () {
            return ReactSharedInternals.H.useTransition();
        };
        exports.version = "19.0.8";
    }
});
// ../../../node_modules/react/index.js
var require_react = __commonJS({
    "../../../node_modules/react/index.js"(exports, module) {
        "use strict";
        if (true) {
            module.exports = require_react_production();
        }
        else {
            module.exports = null;
        }
    }
});
// ../../../node_modules/react/cjs/react-jsx-runtime.production.js
var require_react_jsx_runtime_production = __commonJS({
    "../../../node_modules/react/cjs/react-jsx-runtime.production.js"(exports) {
        "use strict";
        var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
        var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
        function jsxProd(type, config, maybeKey) {
            var key = null;
            void 0 !== maybeKey && (key = "" + maybeKey);
            void 0 !== config.key && (key = "" + config.key);
            if ("key" in config) {
                maybeKey = {};
                for (var propName in config)
                    "key" !== propName && (maybeKey[propName] = config[propName]);
            }
            else
                maybeKey = config;
            config = maybeKey.ref;
            return {
                $$typeof: REACT_ELEMENT_TYPE,
                type,
                key,
                ref: void 0 !== config ? config : null,
                props: maybeKey
            };
        }
        exports.Fragment = REACT_FRAGMENT_TYPE;
        exports.jsx = jsxProd;
        exports.jsxs = jsxProd;
    }
});
// ../../../node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
    "../../../node_modules/react/jsx-runtime.js"(exports, module) {
        "use strict";
        if (true) {
            module.exports = require_react_jsx_runtime_production();
        }
        else {
            module.exports = null;
        }
    }
});
// src/constants/languages.ts
var languages = [
    {
        code: "aa",
        name_en: "Afar",
        name_ja: "\u30A2\u30D5\u30A1\u30EB\u8A9E",
        name_native: "Afaraf",
        greeting: "Nagaadah!"
    },
    {
        code: "ab",
        name_en: "Abkhazian",
        name_ja: "\u30A2\u30D6\u30CF\u30BA\u8A9E",
        name_native: "\u0410\u04A7\u0441\u0443\u0430 \u0431\u044B\u0437\u0448\u04D9\u0430",
        greeting: "\u0411\u0437\u0438\u0430 \u0443\u0431\u0435\u0438\u0442!"
    },
    {
        code: "ae",
        name_en: "Avestan",
        name_ja: "\u30A2\u30F4\u30A7\u30B9\u30BF\u30FC\u8A9E",
        name_native: "Avest\u0101",
        greeting: "N\u0259m\u014D!"
    },
    {
        code: "af",
        name_en: "Afrikaans",
        name_ja: "\u30A2\u30D5\u30EA\u30AB\u30FC\u30F3\u30B9\u8A9E",
        name_native: "Afrikaans",
        greeting: "Hallo!"
    },
    {
        code: "ak",
        name_en: "Akan",
        name_ja: "\u30A2\u30AB\u30F3\u8A9E",
        name_native: "Akan",
        greeting: "\u0190te s\u025Bn?"
    },
    {
        code: "am",
        name_en: "Amharic",
        name_ja: "\u30A2\u30E0\u30CF\u30E9\u8A9E",
        name_native: "\u12A0\u121B\u122D\u129B",
        greeting: "\u1230\u120B\u121D!"
    },
    {
        code: "an",
        name_en: "Aragonese",
        name_ja: "\u30A2\u30E9\u30B4\u30F3\u8A9E",
        name_native: "Aragon\xE9s",
        greeting: "Buenas!"
    },
    {
        code: "ar",
        name_en: "Arabic",
        name_ja: "\u30A2\u30E9\u30D3\u30A2\u8A9E",
        name_native: "\u0627\u0644\u0639\u0631\u0628\u064A\u0629",
        greeting: "\u0645\u0631\u062D\u0628\u0627!"
    },
    {
        code: "as",
        name_en: "Assamese",
        name_ja: "\u30A2\u30C3\u30B5\u30E0\u8A9E",
        name_native: "\u0985\u09B8\u09AE\u09C0\u09AF\u09BC\u09BE",
        greeting: "\u09A8\u09AE\u09B8\u09CD\u0995\u09BE\u09F0!"
    },
    {
        code: "av",
        name_en: "Avaric",
        name_ja: "\u30A2\u30F4\u30A1\u30EB\u8A9E",
        name_native: "\u041C\u0430\u0433\u04CF\u0430\u0440\u0443\u043B \u043C\u0430\u0446\u04CF",
        greeting: "\u0410\u0441\u0441\u0430\u043B\u0430\u043C\u0443\u0433\u04CF\u0430\u043B\u0430\u0439\u043A\u0443\u043C!"
    },
    {
        code: "ay",
        name_en: "Aymara",
        name_ja: "\u30A2\u30A4\u30DE\u30E9\u8A9E",
        name_native: "Aymar aru",
        greeting: "Kamisaraki!"
    },
    {
        code: "az",
        name_en: "Azerbaijani",
        name_ja: "\u30A2\u30BC\u30EB\u30D0\u30A4\u30B8\u30E3\u30F3\u8A9E",
        name_native: "Az\u0259rbaycan",
        greeting: "Salam!"
    },
    {
        code: "ba",
        name_en: "Bashkir",
        name_ja: "\u30D0\u30B7\u30AD\u30FC\u30EB\u8A9E",
        name_native: "\u0411\u0430\u0448\u04A1\u043E\u0440\u0442 \u0442\u0435\u043B\u0435",
        greeting: "\u0421\u04D9\u043B\u04D9\u043C!"
    },
    {
        code: "be",
        name_en: "Belarusian",
        name_ja: "\u30D9\u30E9\u30EB\u30FC\u30B7\u8A9E",
        name_native: "\u0411\u0435\u043B\u0430\u0440\u0443\u0441\u043A\u0430\u044F",
        greeting: "\u041F\u0440\u044B\u0432\u0456\u0442\u0430\u043D\u043D\u0435!"
    },
    {
        code: "bg",
        name_en: "Bulgarian",
        name_ja: "\u30D6\u30EB\u30AC\u30EA\u30A2\u8A9E",
        name_native: "\u0411\u044A\u043B\u0433\u0430\u0440\u0441\u043A\u0438",
        greeting: "\u0417\u0434\u0440\u0430\u0432\u0435\u0439!"
    },
    {
        code: "bho",
        name_en: "Bhojpuri",
        name_ja: "\u30DC\u30FC\u30B8\u30E5\u30D7\u30EA\u30FC\u8A9E",
        name_native: "\u092D\u094B\u091C\u092A\u0941\u0930\u0940",
        greeting: "\u092A\u094D\u0930\u0923\u093E\u092E!"
    },
    {
        code: "qbi",
        name_en: "Bisaya",
        name_ja: "\u30D3\u30B5\u30E4\u8A9E",
        name_native: "Bisaya",
        greeting: "Kumusta!"
    },
    {
        code: "bi",
        name_en: "Bislama",
        name_ja: "\u30D3\u30B9\u30E9\u30DE\u8A9E",
        name_native: "Bislama",
        greeting: "Halo!"
    },
    {
        code: "bm",
        name_en: "Bambara",
        name_ja: "\u30D0\u30F3\u30D0\u30E9\u8A9E",
        name_native: "Bamanakan",
        greeting: "I ni ce!"
    },
    {
        code: "bn",
        name_en: "Bengali",
        name_ja: "\u30D9\u30F3\u30AC\u30EB\u8A9E",
        name_alt: "Bangla",
        name_native: "\u09AC\u09BE\u0982\u09B2\u09BE",
        greeting: "\u09A8\u09AE\u09B8\u09CD\u0995\u09BE\u09B0!"
    },
    {
        code: "bo",
        name_en: "Tibetan",
        name_ja: "\u30C1\u30D9\u30C3\u30C8\u8A9E",
        name_native: "\u0F56\u0F7C\u0F51\u0F0B\u0F66\u0F90\u0F51\u0F0B",
        greeting: "\u0F56\u0F40\u0FB2\u0F0B\u0F64\u0F72\u0F66\u0F0B\u0F56\u0F51\u0F7A\u0F0B\u0F63\u0F7A\u0F42\u0F66\u0F0D"
    },
    {
        code: "br",
        name_en: "Breton",
        name_ja: "\u30D6\u30EB\u30C8\u30F3\u8A9E",
        name_native: "Brezhoneg",
        greeting: "Demat!"
    },
    {
        code: "bs",
        name_en: "Bosnian",
        name_ja: "\u30DC\u30B9\u30CB\u30A2\u8A9E",
        name_native: "Bosanski",
        greeting: "Zdravo!"
    },
    {
        code: "ca",
        name_en: "Catalan",
        name_ja: "\u30AB\u30BF\u30EB\u30FC\u30CB\u30E3\u8A9E",
        name_native: "Catal\xE0",
        greeting: "Hola!"
    },
    {
        code: "ce",
        name_en: "Chechen",
        name_ja: "\u30C1\u30A7\u30C1\u30A7\u30F3\u8A9E",
        name_native: "\u041D\u043E\u0445\u0447\u0438\u0439\u043D",
        greeting: "\u041C\u0430\u0440\u0448\u0430\u043B\u043B\u0430!"
    },
    {
        code: "ceb",
        name_en: "Cebuano",
        name_ja: "\u30BB\u30D6\u30A2\u30CE\u8A9E",
        name_native: "Cebuano",
        greeting: "Kumusta!"
    },
    {
        code: "ch",
        name_en: "Chamorro",
        name_ja: "\u30C1\u30E3\u30E2\u30ED\u8A9E",
        name_native: "Chamoru",
        greeting: "H\xE5fa adai!"
    },
    {
        code: "ckb",
        name_en: "Kurdish (Sorani)",
        name_ja: "\u30AF\u30EB\u30C9\u8A9E\uFF08\u30BD\u30E9\u30CB\u8A9E\uFF09",
        name_native: "\u06A9\u0648\u0631\u062F\u06CC",
        greeting: "\u0633\u06B5\u0627\u0648!"
    },
    {
        code: "co",
        name_en: "Corsican",
        name_ja: "\u30B3\u30EB\u30B7\u30AB\u8A9E",
        name_native: "Corsu",
        greeting: "Bonghjornu!"
    },
    {
        code: "cr",
        name_en: "Cree",
        name_ja: "\u30AF\u30EA\u30FC\u8A9E",
        name_native: "\u14C0\u1426\u1403\u152D\u140D\u140F\u1423",
        greeting: "\u1455\u14C2\u14EF!"
    },
    {
        code: "cs",
        name_en: "Czech",
        name_ja: "\u30C1\u30A7\u30B3\u8A9E",
        name_native: "\u010Ce\u0161tina",
        greeting: "Ahoj!"
    },
    {
        code: "cu",
        name_en: "Old Church Slavonic",
        name_ja: "\u53E4\u4EE3\u6559\u4F1A\u30B9\u30E9\u30F4\u8A9E",
        name_native: "\u0421\u043B\u043E\u0432\u0463\u043D\u044C\u0441\u043A\u044A",
        greeting: "\u0417\u0434\u0440\u0430\u0432\u044A!"
    },
    {
        code: "cv",
        name_en: "Chuvash",
        name_ja: "\u30C1\u30E5\u30F4\u30A1\u30B7\u8A9E",
        name_native: "\u0427\u04D1\u0432\u0430\u0448",
        greeting: "\u0421\u0430\u043B\u0430\u043C!"
    },
    {
        code: "cy",
        name_en: "Welsh",
        name_ja: "\u30A6\u30A7\u30FC\u30EB\u30BA\u8A9E",
        name_native: "Cymraeg",
        greeting: "Helo!"
    },
    {
        code: "da",
        name_en: "Danish",
        name_ja: "\u30C7\u30F3\u30DE\u30FC\u30AF\u8A9E",
        name_native: "Dansk",
        greeting: "Hej!"
    },
    {
        code: "de",
        name_en: "German",
        name_ja: "\u30C9\u30A4\u30C4\u8A9E",
        name_native: "Deutsch",
        greeting: "Hallo!"
    },
    {
        code: "dv",
        name_en: "Divehi",
        name_ja: "\u30C7\u30A3\u30D9\u30D2\u8A9E",
        name_native: "\u078B\u07A8\u0788\u07AC\u0780\u07A8",
        greeting: "\u0790\u07A6\u078D\u07A7\u0789\u07B0!"
    },
    {
        code: "dz",
        name_en: "Dzongkha",
        name_ja: "\u30BE\u30F3\u30AB\u8A9E",
        name_native: "\u0F62\u0FAB\u0F7C\u0F44\u0F0B\u0F41",
        greeting: "\u0F66\u0F90\u0F74\u0F0B\u0F42\u0F5F\u0F74\u0F42\u0F66\u0F0B\u0F56\u0F5F\u0F44\u0F0B\u0F54\u0F7C\u0F0D"
    },
    {
        code: "ee",
        name_en: "Ewe",
        name_ja: "\u30A8\u30A6\u30A7\u8A9E",
        name_native: "E\u028Begbe",
        greeting: "Woez\u0254!"
    },
    {
        code: "el",
        name_en: "Greek",
        name_ja: "\u30AE\u30EA\u30B7\u30E3\u8A9E",
        name_native: "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC",
        greeting: "\u0393\u03B5\u03B9\u03B1 \u03C3\u03BF\u03C5!"
    },
    {
        code: "en",
        name_en: "English",
        name_ja: "\u82F1\u8A9E",
        name_native: "English",
        greeting: "Hello!"
    },
    {
        code: "eo",
        name_en: "Esperanto",
        name_ja: "\u30A8\u30B9\u30DA\u30E9\u30F3\u30C8",
        name_native: "Esperanto",
        greeting: "Saluton!"
    },
    {
        code: "es",
        name_en: "Spanish",
        name_ja: "\u30B9\u30DA\u30A4\u30F3\u8A9E",
        name_native: "Espa\xF1ol",
        greeting: "\xA1Hola!"
    },
    {
        code: "et",
        name_en: "Estonian",
        name_ja: "\u30A8\u30B9\u30C8\u30CB\u30A2\u8A9E",
        name_native: "Eesti",
        greeting: "Tere!"
    },
    {
        code: "eu",
        name_en: "Basque",
        name_ja: "\u30D0\u30B9\u30AF\u8A9E",
        name_native: "Euskara",
        greeting: "Kaixo!"
    },
    {
        code: "fa",
        name_en: "Persian",
        name_ja: "\u30DA\u30EB\u30B7\u30A2\u8A9E",
        name_native: "\u0641\u0627\u0631\u0633\u06CC",
        greeting: "\u0633\u0644\u0627\u0645!"
    },
    {
        code: "ff",
        name_en: "Fula",
        name_ja: "\u30D5\u30E9\u8A9E",
        name_native: "Fulfulde",
        greeting: "Hono mba\u0257aa?"
    },
    {
        code: "fi",
        name_en: "Finnish",
        name_ja: "\u30D5\u30A3\u30F3\u30E9\u30F3\u30C9\u8A9E",
        name_native: "Suomi",
        greeting: "Moi!"
    },
    {
        code: "fj",
        name_en: "Fijian",
        name_ja: "\u30D5\u30A3\u30B8\u30FC\u8A9E",
        name_native: "Vosa Vakaviti",
        greeting: "Bula!"
    },
    {
        code: "fo",
        name_en: "Faroese",
        name_ja: "\u30D5\u30A7\u30ED\u30FC\u8A9E",
        name_native: "F\xF8royskt",
        greeting: "Hall\xF3!"
    },
    {
        code: "fr",
        name_en: "French",
        name_ja: "\u30D5\u30E9\u30F3\u30B9\u8A9E",
        name_native: "Fran\xE7ais",
        greeting: "Bonjour !"
    },
    {
        code: "fy",
        name_en: "Western Frisian",
        name_ja: "\u30D5\u30EA\u30B8\u30A2\u8A9E",
        name_native: "Frysk",
        greeting: "Hoi!"
    },
    {
        code: "ga",
        name_en: "Irish",
        name_ja: "\u30A2\u30A4\u30EB\u30E9\u30F3\u30C9\u8A9E",
        name_native: "Gaeilge",
        greeting: "Dia dhuit!"
    },
    {
        code: "gd",
        name_en: "Scottish Gaelic",
        name_alt: "Gaelic (Scottish)",
        name_ja: "\u30B9\u30B3\u30C3\u30C8\u30E9\u30F3\u30C9\u30FB\u30B2\u30FC\u30EB\u8A9E",
        name_native: "G\xE0idhlig",
        greeting: "Hal\xF2!"
    },
    {
        code: "gl",
        name_en: "Galician",
        name_ja: "\u30AC\u30EA\u30B7\u30A2\u8A9E",
        name_native: "Galego",
        greeting: "Ola!"
    },
    {
        code: "gn",
        name_en: "Guarani",
        name_ja: "\u30B0\u30A2\u30E9\u30CB\u30FC\u8A9E",
        name_native: "Ava\xF1e'\u1EBD",
        greeting: "Maitei!"
    },
    {
        code: "gu",
        name_en: "Gujarati",
        name_ja: "\u30B0\u30B8\u30E3\u30E9\u30FC\u30C8\u8A9E",
        name_native: "\u0A97\u0AC1\u0A9C\u0AB0\u0ABE\u0AA4\u0AC0",
        greeting: "\u0AA8\u0AAE\u0AB8\u0ACD\u0AA4\u0AC7!"
    },
    {
        code: "gv",
        name_en: "Manx",
        name_ja: "\u30DE\u30F3\u5CF6\u8A9E",
        name_native: "Gaelg",
        greeting: "Kys t'ou?"
    },
    {
        code: "ha",
        name_en: "Hausa",
        name_ja: "\u30CF\u30A6\u30B5\u8A9E",
        name_native: "Hausa",
        greeting: "Sannu!"
    },
    {
        code: "he",
        name_en: "Hebrew",
        name_ja: "\u30D8\u30D6\u30E9\u30A4\u8A9E",
        name_native: "\u05E2\u05D1\u05E8\u05D9\u05EA",
        greeting: "\u05E9\u05DC\u05D5\u05DD!"
    },
    {
        code: "hi",
        name_en: "Hindi",
        name_ja: "\u30D2\u30F3\u30C7\u30A3\u30FC\u8A9E",
        name_native: "\u0939\u093F\u0928\u094D\u0926\u0940",
        greeting: "\u0928\u092E\u0938\u094D\u0924\u0947!"
    },
    {
        code: "hil",
        name_en: "Hiligaynon",
        name_ja: "\u30D2\u30EA\u30AC\u30A4\u30CE\u30F3\u8A9E",
        name_alt: "Ilonggo",
        name_native: "Hiligaynon",
        greeting: "Kamusta!"
    },
    {
        code: "ho",
        name_en: "Hiri Motu",
        name_ja: "\u30D2\u30EA\u30E2\u30C8\u30A5\u8A9E",
        name_native: "Hiri Motu",
        greeting: "Oi namo?"
    },
    {
        code: "hr",
        name_en: "Croatian",
        name_ja: "\u30AF\u30ED\u30A2\u30C1\u30A2\u8A9E",
        name_native: "Hrvatski",
        greeting: "Bok!"
    },
    {
        code: "ht",
        name_en: "Haitian Creole",
        name_ja: "\u30CF\u30A4\u30C1\u30FB\u30AF\u30EC\u30AA\u30FC\u30EB\u8A9E",
        name_native: "Krey\xF2l ayisyen",
        greeting: "Bonjou!"
    },
    {
        code: "hu",
        name_en: "Hungarian",
        name_ja: "\u30CF\u30F3\u30AC\u30EA\u30FC\u8A9E",
        name_native: "Magyar",
        greeting: "Szia!"
    },
    {
        code: "hy",
        name_en: "Armenian",
        name_ja: "\u30A2\u30EB\u30E1\u30CB\u30A2\u8A9E",
        name_native: "\u0540\u0561\u0575\u0565\u0580\u0565\u0576",
        greeting: "\u0532\u0561\u0580\u0565\u0582!"
    },
    {
        code: "hz",
        name_en: "Herero",
        name_ja: "\u30D8\u30EC\u30ED\u8A9E",
        name_native: "Otjiherero",
        greeting: "Perivi!"
    },
    {
        code: "ia",
        name_en: "Interlingua",
        name_ja: "\u30A4\u30F3\u30BF\u30FC\u30EA\u30F3\u30B0\u30A2",
        name_native: "Interlingua",
        greeting: "Salute!"
    },
    {
        code: "id",
        name_en: "Indonesian",
        name_ja: "\u30A4\u30F3\u30C9\u30CD\u30B7\u30A2\u8A9E",
        name_native: "Bahasa Indonesia",
        greeting: "Halo!"
    },
    {
        code: "ie",
        name_en: "Interlingue",
        name_ja: "\u30A4\u30F3\u30BF\u30FC\u30EA\u30F3\u30B0",
        name_native: "Interlingue",
        greeting: "Bon die!"
    },
    {
        code: "ig",
        name_en: "Igbo",
        name_ja: "\u30A4\u30DC\u8A9E",
        name_native: "Igbo",
        greeting: "Ndeewo!"
    },
    {
        code: "ii",
        name_en: "Sichuan Yi",
        name_ja: "\u56DB\u5DDD\u5F5D\u8A9E",
        name_native: "\uA188\uA320\uA259",
        greeting: "\uA18F\uA27E\uFF01"
    },
    {
        code: "ik",
        name_en: "Inupiaq",
        name_ja: "\u30A4\u30CC\u30D4\u30A2\u30C3\u30AF\u8A9E",
        name_native: "I\xF1upiaq",
        greeting: "Haluu!"
    },
    {
        code: "ilo",
        name_en: "Ilocano",
        name_ja: "\u30A4\u30ED\u30AB\u30CE\u8A9E",
        name_alt: "Iloko",
        name_native: "Ilokano",
        greeting: "Kablaaw!"
    },
    {
        code: "io",
        name_en: "Ido",
        name_ja: "\u30A4\u30C9\u8A9E",
        name_native: "Ido",
        greeting: "Saluto!"
    },
    {
        code: "is",
        name_en: "Icelandic",
        name_ja: "\u30A2\u30A4\u30B9\u30E9\u30F3\u30C9\u8A9E",
        name_native: "\xCDslenska",
        greeting: "Hall\xF3!"
    },
    {
        code: "it",
        name_en: "Italian",
        name_ja: "\u30A4\u30BF\u30EA\u30A2\u8A9E",
        name_native: "Italiano",
        greeting: "Ciao!"
    },
    {
        code: "iu",
        name_en: "Inuktitut",
        name_ja: "\u30A4\u30CC\u30AF\u30C6\u30A3\u30C8\u30A5\u30C3\u30C8\u8A9E",
        name_native: "\u1403\u14C4\u1483\u144E\u1450\u1466",
        greeting: "\u140A\u1403!"
    },
    {
        code: "ja",
        name_en: "Japanese",
        name_ja: "\u65E5\u672C\u8A9E",
        name_native: "\u65E5\u672C\u8A9E",
        greeting: "\u3053\u3093\u306B\u3061\u306F\uFF01"
    },
    {
        code: "jv",
        name_en: "Javanese",
        name_ja: "\u30B8\u30E3\u30EF\u8A9E",
        name_native: "Jawa",
        greeting: "Halo!"
    },
    {
        code: "ka",
        name_en: "Georgian",
        name_ja: "\u30B8\u30E7\u30FC\u30B8\u30A2\u8A9E",
        name_native: "\u1CA5\u10D0\u10E0\u10D7\u10E3\u10DA\u10D8",
        greeting: "\u10D2\u10D0\u10DB\u10D0\u10E0\u10EF\u10DD\u10D1\u10D0!"
    },
    {
        code: "kg",
        name_en: "Kongo",
        name_ja: "\u30B3\u30F3\u30B4\u8A9E",
        name_native: "Kikongo",
        greeting: "Mbote!"
    },
    {
        code: "ki",
        name_en: "Kikuyu",
        name_ja: "\u30AD\u30AF\u30E6\u8A9E",
        name_native: "Gikuyu",
        greeting: "W\u0129 mwega!"
    },
    {
        code: "kj",
        name_en: "Kuanyama",
        name_ja: "\u30AF\u30EF\u30CB\u30E3\u30DE\u8A9E",
        name_native: "Kuanyama",
        greeting: "Ongaipi?"
    },
    {
        code: "kk",
        name_en: "Kazakh",
        name_ja: "\u30AB\u30B6\u30D5\u8A9E",
        name_native: "\u049A\u0430\u0437\u0430\u049B \u0442\u0456\u043B\u0456",
        greeting: "\u0421\u04D9\u043B\u0435\u043C!"
    },
    {
        code: "kl",
        name_en: "Kalaallisut",
        name_ja: "\u30B0\u30EA\u30FC\u30F3\u30E9\u30F3\u30C9\u8A9E",
        name_native: "Kalaallisut",
        greeting: "Aluu!"
    },
    {
        code: "km",
        name_en: "Khmer",
        name_ja: "\u30AF\u30E1\u30FC\u30EB\u8A9E",
        name_native: "\u1781\u17D2\u1798\u17C2\u179A",
        greeting: "\u179F\u17BD\u179F\u17D2\u178F\u17B8!"
    },
    {
        code: "kn",
        name_en: "Kannada",
        name_ja: "\u30AB\u30F3\u30CA\u30C0\u8A9E",
        name_native: "\u0C95\u0CA8\u0CCD\u0CA8\u0CA1",
        greeting: "\u0CA8\u0CAE\u0CB8\u0CCD\u0C95\u0CBE\u0CB0!"
    },
    {
        code: "ko",
        name_en: "Korean",
        name_ja: "\u97D3\u56FD\u8A9E",
        name_native: "\uD55C\uAD6D\uC5B4",
        greeting: "\uC548\uB155\uD558\uC138\uC694!"
    },
    {
        code: "kr",
        name_en: "Kanuri",
        name_ja: "\u30AB\u30CC\u30EA\u8A9E",
        name_native: "Kanuri",
        greeting: "Barka!"
    },
    {
        code: "ks",
        name_en: "Kashmiri",
        name_ja: "\u30AB\u30B7\u30DF\u30FC\u30EB\u8A9E",
        name_native: "\u06A9\u0672\u0634\u064F\u0631",
        greeting: "\u0622\u062F\u0627\u0628!"
    },
    {
        code: "ku",
        name_en: "Kurdish (Kurmanji)",
        name_ja: "\u30AF\u30EB\u30C9\u8A9E\uFF08\u30AF\u30EB\u30DE\u30F3\u30B8\u30FC\u8A9E\uFF09",
        name_native: "Kurd\xEE",
        greeting: "Silav!"
    },
    {
        code: "kv",
        name_en: "Komi",
        name_ja: "\u30B3\u30DF\u8A9E",
        name_native: "\u041A\u043E\u043C\u0438 \u043A\u044B\u0432",
        greeting: "\u0411\u0443\u0440 \u043B\u0443\u043D!"
    },
    {
        code: "kw",
        name_en: "Cornish",
        name_ja: "\u30B3\u30FC\u30F3\u30A6\u30A9\u30FC\u30EB\u8A9E",
        name_native: "Kernewek",
        greeting: "Dydh da!"
    },
    {
        code: "ky",
        name_en: "Kyrgyz",
        name_alt: "Kirghiz",
        name_ja: "\u30AD\u30EB\u30AE\u30B9\u8A9E",
        name_native: "\u041A\u044B\u0440\u0433\u044B\u0437\u0447\u0430",
        greeting: "\u0421\u0430\u043B\u0430\u043C!"
    },
    {
        code: "la",
        name_en: "Latin",
        name_ja: "\u30E9\u30C6\u30F3\u8A9E",
        name_native: "Latina",
        greeting: "Salve!"
    },
    {
        code: "lb",
        name_en: "Luxembourgish",
        name_ja: "\u30EB\u30AF\u30BB\u30F3\u30D6\u30EB\u30AF\u8A9E",
        name_native: "L\xEBtzebuergesch",
        greeting: "Moien!"
    },
    {
        code: "lg",
        name_en: "Ganda",
        name_ja: "\u30AC\u30F3\u30C0\u8A9E",
        name_native: "Luganda",
        greeting: "Oli otya!"
    },
    {
        code: "li",
        name_en: "Limburgish",
        name_ja: "\u30EA\u30F3\u30D6\u30EB\u30D5\u8A9E",
        name_native: "Limburgs",
        greeting: "Hoi!"
    },
    {
        code: "ln",
        name_en: "Lingala",
        name_ja: "\u30EA\u30F3\u30AC\u30E9\u8A9E",
        name_native: "Ling\xE1la",
        greeting: "Mbote!"
    },
    {
        code: "lo",
        name_en: "Lao",
        name_ja: "\u30E9\u30AA\u8A9E",
        name_native: "\u0EA5\u0EB2\u0EA7",
        greeting: "\u0EAA\u0EB0\u0E9A\u0EB2\u0E8D\u0E94\u0EB5!"
    },
    {
        code: "lt",
        name_en: "Lithuanian",
        name_ja: "\u30EA\u30C8\u30A2\u30CB\u30A2\u8A9E",
        name_native: "Lietuvi\u0173",
        greeting: "Labas!"
    },
    {
        code: "lu",
        name_en: "Luba-Katanga",
        name_ja: "\u30EB\u30D0\u30FB\u30AB\u30BF\u30F3\u30AC\u8A9E",
        name_native: "Tshiluba",
        greeting: "Moyo!"
    },
    {
        code: "lv",
        name_en: "Latvian",
        name_ja: "\u30E9\u30C8\u30D3\u30A2\u8A9E",
        name_native: "Latvie\u0161u",
        greeting: "Sveiki!"
    },
    {
        code: "mai",
        name_en: "Maithili",
        name_ja: "\u30DE\u30A4\u30C6\u30A3\u30EA\u30FC\u8A9E",
        name_native: "\u092E\u0948\u0925\u093F\u0932\u0940",
        greeting: "\u092A\u094D\u0930\u0923\u093E\u092E!"
    },
    {
        code: "mg",
        name_en: "Malagasy",
        name_ja: "\u30DE\u30C0\u30AC\u30B9\u30AB\u30EB\u8A9E",
        name_native: "Malagasy",
        greeting: "Salama!"
    },
    {
        code: "mh",
        name_en: "Marshallese",
        name_ja: "\u30DE\u30FC\u30B7\u30E3\u30EB\u8A9E",
        name_native: "Kajin M\u0327aje\u013C",
        greeting: "Iokwe!"
    },
    {
        code: "mi",
        name_en: "M\u0101ori",
        name_ja: "\u30DE\u30AA\u30EA\u8A9E",
        name_native: "M\u0101ori",
        greeting: "Kia ora!"
    },
    {
        code: "mk",
        name_en: "Macedonian",
        name_ja: "\u30DE\u30B1\u30C9\u30CB\u30A2\u8A9E",
        name_native: "\u041C\u0430\u043A\u0435\u0434\u043E\u043D\u0441\u043A\u0438",
        greeting: "\u0417\u0434\u0440\u0430\u0432\u043E!"
    },
    {
        code: "ml",
        name_en: "Malayalam",
        name_ja: "\u30DE\u30E9\u30E4\u30FC\u30E9\u30E0\u8A9E",
        name_native: "\u0D2E\u0D32\u0D2F\u0D3E\u0D33\u0D02",
        greeting: "\u0D28\u0D2E\u0D38\u0D4D\u0D15\u0D3E\u0D30\u0D02!"
    },
    {
        code: "mn",
        name_en: "Mongolian",
        name_ja: "\u30E2\u30F3\u30B4\u30EB\u8A9E",
        name_native: "\u041C\u043E\u043D\u0433\u043E\u043B",
        greeting: "\u0421\u0430\u0439\u043D \u0443\u0443!"
    },
    {
        code: "mr",
        name_en: "Marathi",
        name_ja: "\u30DE\u30E9\u30FC\u30C6\u30A3\u30FC\u8A9E",
        name_native: "\u092E\u0930\u093E\u0920\u0940",
        greeting: "\u0928\u092E\u0938\u094D\u0915\u093E\u0930!"
    },
    {
        code: "ms",
        name_en: "Malay",
        name_ja: "\u30DE\u30EC\u30FC\u8A9E",
        name_native: "Bahasa Melayu",
        greeting: "Helo!"
    },
    {
        code: "mt",
        name_en: "Maltese",
        name_ja: "\u30DE\u30EB\u30BF\u8A9E",
        name_native: "Malti",
        greeting: "Bon\u0121u!"
    },
    {
        code: "my",
        name_en: "Burmese",
        name_ja: "\u30DF\u30E3\u30F3\u30DE\u30FC\u8A9E",
        name_alt: "\u30D3\u30EB\u30DE\u8A9E",
        name_native: "\u1019\u103C\u1014\u103A\u1019\u102C\u1018\u102C\u101E\u102C",
        greeting: "\u1019\u1004\u103A\u1039\u1002\u101C\u102C\u1015\u102B!"
    },
    {
        code: "na",
        name_en: "Nauru",
        name_ja: "\u30CA\u30A6\u30EB\u8A9E",
        name_native: "Dorerin Naoero",
        greeting: "Ekamawir omo!"
    },
    {
        code: "nb",
        name_en: "Norwegian Bokm\xE5l",
        name_ja: "\u30CE\u30EB\u30A6\u30A7\u30FC\u8A9E\u30D6\u30FC\u30AF\u30E2\u30FC\u30EB",
        name_native: "Norsk bokm\xE5l",
        greeting: "Hei!"
    },
    {
        code: "nd",
        name_en: "Northern Ndebele",
        name_alt: "Ndebele, North",
        name_ja: "\u5317\u30F3\u30C7\u30D9\u30EC\u8A9E",
        name_native: "IsiNdebele",
        greeting: "Salibonani!"
    },
    {
        code: "ne",
        name_en: "Nepali",
        name_ja: "\u30CD\u30D1\u30FC\u30EB\u8A9E",
        name_native: "\u0928\u0947\u092A\u093E\u0932\u0940",
        greeting: "\u0928\u092E\u0938\u094D\u0924\u0947!"
    },
    {
        code: "ng",
        name_en: "Ndonga",
        name_ja: "\u30F3\u30C9\u30F3\u30AC\u8A9E",
        name_native: "Oshindonga",
        greeting: "Ongiini?"
    },
    {
        code: "nl",
        name_en: "Dutch",
        name_ja: "\u30AA\u30E9\u30F3\u30C0\u8A9E",
        name_native: "Nederlands",
        greeting: "Hallo!"
    },
    {
        code: "nn",
        name_en: "Norwegian Nynorsk",
        name_ja: "\u30CE\u30EB\u30A6\u30A7\u30FC\u8A9E\u30CB\u30FC\u30CE\u30B7\u30E5\u30AF",
        name_native: "Norsk nynorsk",
        greeting: "Hei!"
    },
    {
        code: "no",
        name_en: "Norwegian",
        name_ja: "\u30CE\u30EB\u30A6\u30A7\u30FC\u8A9E",
        name_native: "Norsk",
        greeting: "Hei!"
    },
    {
        code: "nr",
        name_en: "Southern Ndebele",
        name_alt: "Ndebele, South",
        name_ja: "\u5357\u30F3\u30C7\u30D9\u30EC\u8A9E",
        name_native: "IsiNdebele seSewula",
        greeting: "Lotjhani!"
    },
    {
        code: "nv",
        name_en: "Navajo",
        name_ja: "\u30CA\u30D0\u30DB\u8A9E",
        name_native: "Din\xE9 bizaad",
        greeting: "Y\xE1'\xE1t'\xE9\xE9h!"
    },
    {
        code: "ny",
        name_en: "Chichewa",
        name_ja: "\u30C1\u30A7\u30EF\u8A9E",
        name_native: "Chichewa",
        greeting: "Moni!"
    },
    {
        code: "oc",
        name_en: "Occitan",
        name_ja: "\u30AA\u30C3\u30AF\u8A9E",
        name_native: "Occitan",
        greeting: "Bonjorn!"
    },
    {
        code: "oj",
        name_en: "Ojibwa",
        name_ja: "\u30AA\u30B8\u30D6\u30A6\u30A7\u30FC\u8A9E",
        name_native: "\u140A\u14C2\u1511\u14C8\u142F\u14A7\u140E\u14D0",
        greeting: "Boozhoo!"
    },
    {
        code: "om",
        name_en: "Oromo",
        name_ja: "\u30AA\u30ED\u30E2\u8A9E",
        name_native: "Oromoo",
        greeting: "Akkam!"
    },
    {
        code: "or",
        name_en: "Odia",
        name_alt: "Oriya",
        name_ja: "\u30AA\u30C7\u30A3\u30A2\u8A9E",
        name_native: "\u0B13\u0B21\u0B3C\u0B3F\u0B06",
        greeting: "\u0B28\u0B2E\u0B38\u0B4D\u0B15\u0B3E\u0B30!"
    },
    {
        code: "os",
        name_en: "Ossetian",
        name_ja: "\u30AA\u30BB\u30C1\u30A2\u8A9E",
        name_native: "\u0418\u0440\u043E\u043D",
        greeting: "\u0414\u04D5 \u0431\u043E\u043D \u0445\u043E\u0440\u0437!"
    },
    {
        code: "pa",
        name_en: "Punjabi",
        name_alt: "Panjabi",
        name_ja: "\u30D1\u30F3\u30B8\u30E3\u30D6\u8A9E",
        name_native: "\u0A2A\u0A70\u0A1C\u0A3E\u0A2C\u0A40",
        greeting: "\u0A38\u0A24 \u0A38\u0A4D\u0A30\u0A40 \u0A05\u0A15\u0A3E\u0A32!"
    },
    {
        code: "pi",
        name_en: "Pali",
        name_ja: "\u30D1\u30FC\u30EA\u8A9E",
        name_native: "\u092A\u093E\u0932\u093F",
        greeting: "\u0938\u094B\u0924\u094D\u0925\u093F \u0939\u094B\u0924\u0941!"
    },
    {
        code: "pl",
        name_en: "Polish",
        name_ja: "\u30DD\u30FC\u30E9\u30F3\u30C9\u8A9E",
        name_native: "Polski",
        greeting: "Cze\u015B\u0107!"
    },
    {
        code: "ps",
        name_en: "Pashto",
        name_alt: "Pushto",
        name_ja: "\u30D1\u30B7\u30E5\u30C8\u8A9E",
        name_native: "\u067E\u069A\u062A\u0648",
        greeting: "\u0633\u0644\u0627\u0645!"
    },
    {
        code: "pt",
        name_en: "Portuguese",
        name_ja: "\u30DD\u30EB\u30C8\u30AC\u30EB\u8A9E",
        name_native: "Portugu\xEAs",
        greeting: "Ol\xE1!"
    },
    {
        code: "qu",
        name_en: "Quechua",
        name_ja: "\u30B1\u30C1\u30E5\u30A2\u8A9E",
        name_native: "Runasimi",
        greeting: "Allillanchu!"
    },
    {
        code: "rm",
        name_en: "Romansh",
        name_ja: "\u30ED\u30DE\u30F3\u30B7\u30E5\u8A9E",
        name_native: "Rumantsch",
        greeting: "Bun di!"
    },
    {
        code: "rn",
        name_en: "Rundi",
        name_ja: "\u30EB\u30F3\u30C7\u30A3\u8A9E",
        name_native: "Ikirundi",
        greeting: "Amahoro!"
    },
    {
        code: "ro",
        name_en: "Romanian",
        name_ja: "\u30EB\u30FC\u30DE\u30CB\u30A2\u8A9E",
        name_native: "Rom\xE2n\u0103",
        greeting: "Salut!"
    },
    {
        code: "ru",
        name_en: "Russian",
        name_ja: "\u30ED\u30B7\u30A2\u8A9E",
        name_native: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439",
        greeting: "\u041F\u0440\u0438\u0432\u0435\u0442!"
    },
    {
        code: "rw",
        name_en: "Kinyarwanda",
        name_ja: "\u30EB\u30EF\u30F3\u30C0\u8A9E",
        name_native: "Ikinyarwanda",
        greeting: "Muraho!"
    },
    {
        code: "sa",
        name_en: "Sanskrit",
        name_ja: "\u30B5\u30F3\u30B9\u30AF\u30EA\u30C3\u30C8",
        name_native: "\u0938\u0902\u0938\u094D\u0915\u0943\u0924\u092E\u094D",
        greeting: "\u0928\u092E\u094B \u0928\u092E\u0903!"
    },
    {
        code: "sc",
        name_en: "Sardinian",
        name_ja: "\u30B5\u30EB\u30C7\u30FC\u30CB\u30E3\u8A9E",
        name_native: "Sardu",
        greeting: "Salude!"
    },
    {
        code: "sd",
        name_en: "Sindhi",
        name_ja: "\u30B7\u30F3\u30C9\u8A9E",
        name_native: "\u0633\u0646\u068C\u064A",
        greeting: "\u0633\u0644\u0627\u0645!"
    },
    {
        code: "se",
        name_en: "Northern S\xE1mi",
        name_ja: "\u5317\u30B5\u30FC\u30DF\u8A9E",
        name_native: "Davvis\xE1megiella",
        greeting: "Bures!"
    },
    {
        code: "sg",
        name_en: "Sango",
        name_ja: "\u30B5\u30F3\u30B4\u8A9E",
        name_native: "S\xE4ng\xF6",
        greeting: "Balao!"
    },
    {
        code: "si",
        name_en: "Sinhala",
        name_ja: "\u30B7\u30F3\u30CF\u30E9\u8A9E",
        name_native: "\u0DC3\u0DD2\u0D82\u0DC4\u0DBD",
        greeting: "\u0D86\u0DBA\u0DD4\u0DB6\u0DDD\u0DC0\u0DB1\u0DCA!"
    },
    {
        code: "sk",
        name_en: "Slovak",
        name_ja: "\u30B9\u30ED\u30D0\u30AD\u30A2\u8A9E",
        name_native: "Sloven\u010Dina",
        greeting: "Ahoj!"
    },
    {
        code: "sl",
        name_en: "Slovenian",
        name_ja: "\u30B9\u30ED\u30D9\u30CB\u30A2\u8A9E",
        name_native: "Sloven\u0161\u010Dina",
        greeting: "\u017Divjo!"
    },
    {
        code: "sm",
        name_en: "Samoan",
        name_ja: "\u30B5\u30E2\u30A2\u8A9E",
        name_native: "Gagana Samoa",
        greeting: "Talofa!"
    },
    {
        code: "sn",
        name_en: "Shona",
        name_ja: "\u30B7\u30E7\u30CA\u8A9E",
        name_native: "ChiShona",
        greeting: "Mhoro!"
    },
    {
        code: "so",
        name_en: "Somali",
        name_ja: "\u30BD\u30DE\u30EA\u8A9E",
        name_native: "Soomaali",
        greeting: "Salaan!"
    },
    {
        code: "sq",
        name_en: "Albanian",
        name_ja: "\u30A2\u30EB\u30D0\u30CB\u30A2\u8A9E",
        name_native: "Shqip",
        greeting: "P\xEBrsh\xEBndetje!"
    },
    {
        code: "sr",
        name_en: "Serbian",
        name_ja: "\u30BB\u30EB\u30D3\u30A2\u8A9E",
        name_native: "\u0421\u0440\u043F\u0441\u043A\u0438",
        greeting: "\u0417\u0434\u0440\u0430\u0432\u043E!"
    },
    {
        code: "ss",
        name_en: "Swati",
        name_ja: "\u30B9\u30EF\u30C6\u30A3\u8A9E",
        name_native: "SiSwati",
        greeting: "Sawubona!"
    },
    {
        code: "st",
        name_en: "Southern Sotho",
        name_alt: "Sotho, Southern",
        name_ja: "\u5357\u30BD\u30C8\u8A9E",
        name_native: "Sesotho",
        greeting: "Lumela!"
    },
    {
        code: "su",
        name_en: "Sundanese",
        name_ja: "\u30B9\u30F3\u30C0\u8A9E",
        name_native: "Basa Sunda",
        greeting: "Sampurasun!"
    },
    {
        code: "sv",
        name_en: "Swedish",
        name_ja: "\u30B9\u30A6\u30A7\u30FC\u30C7\u30F3\u8A9E",
        name_native: "Svenska",
        greeting: "Hej!"
    },
    {
        code: "sw",
        name_en: "Swahili",
        name_ja: "\u30B9\u30EF\u30D2\u30EA\u8A9E",
        name_native: "Kiswahili",
        greeting: "Habari!"
    },
    {
        code: "ta",
        name_en: "Tamil",
        name_ja: "\u30BF\u30DF\u30EB\u8A9E",
        name_native: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD",
        greeting: "\u0BB5\u0BA3\u0B95\u0BCD\u0B95\u0BAE\u0BCD!"
    },
    {
        code: "te",
        name_en: "Telugu",
        name_ja: "\u30C6\u30EB\u30B0\u8A9E",
        name_native: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41",
        greeting: "\u0C28\u0C2E\u0C38\u0C4D\u0C15\u0C3E\u0C30\u0C02!"
    },
    {
        code: "tg",
        name_en: "Tajik",
        name_ja: "\u30BF\u30B8\u30AF\u8A9E",
        name_native: "\u0422\u043E\u04B7\u0438\u043A\u04E3",
        greeting: "\u0421\u0430\u043B\u043E\u043C!"
    },
    {
        code: "th",
        name_en: "Thai",
        name_ja: "\u30BF\u30A4\u8A9E",
        name_native: "\u0E44\u0E17\u0E22",
        greeting: "\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35!"
    },
    {
        code: "ti",
        name_en: "Tigrinya",
        name_ja: "\u30C6\u30A3\u30B0\u30EA\u30CB\u30E3\u8A9E",
        name_native: "\u1275\u130D\u122D\u129B",
        greeting: "\u1230\u120B\u121D!"
    },
    {
        code: "tk",
        name_en: "Turkmen",
        name_ja: "\u30C8\u30EB\u30AF\u30E1\u30F3\u8A9E",
        name_native: "T\xFCrkmen dili",
        greeting: "Salam!"
    },
    {
        code: "tl",
        name_en: "Tagalog",
        name_ja: "\u30BF\u30AC\u30ED\u30B0\u8A9E",
        name_alt: "Filipino",
        name_alt_ja: "\u30D5\u30A3\u30EA\u30D4\u30F3\u8A9E",
        name_native: "Tagalog",
        greeting: "Kamusta!"
    },
    {
        code: "tn",
        name_en: "Tswana",
        name_ja: "\u30C4\u30EF\u30CA\u8A9E",
        name_native: "Setswana",
        greeting: "Dumela!"
    },
    {
        code: "to",
        name_en: "Tongan",
        name_alt: "Tonga (Tonga Islands)",
        name_ja: "\u30C8\u30F3\u30AC\u8A9E",
        name_native: "Lea fakatonga",
        greeting: "M\u0101l\u014D e lelei!"
    },
    {
        code: "tr",
        name_en: "Turkish",
        name_ja: "\u30C8\u30EB\u30B3\u8A9E",
        name_native: "T\xFCrk\xE7e",
        greeting: "Merhaba!"
    },
    {
        code: "ts",
        name_en: "Tsonga",
        name_ja: "\u30C4\u30A9\u30F3\u30AC\u8A9E",
        name_native: "Xitsonga",
        greeting: "Avuxeni!"
    },
    {
        code: "tt",
        name_en: "Tatar",
        name_ja: "\u30BF\u30BF\u30FC\u30EB\u8A9E",
        name_native: "\u0422\u0430\u0442\u0430\u0440",
        greeting: "\u0418\u0441\u04D9\u043D\u043C\u0435\u0441\u0435\u0437!"
    },
    {
        code: "tw",
        name_en: "Twi",
        name_ja: "\u30C8\u30A6\u30A3\u8A9E",
        name_native: "Twi",
        greeting: "\u0190te s\u025Bn?"
    },
    {
        code: "ty",
        name_en: "Tahitian",
        name_ja: "\u30BF\u30D2\u30C1\u8A9E",
        name_native: "Reo Tahiti",
        greeting: "Ia ora na!"
    },
    {
        code: "ug",
        name_en: "Uyghur",
        name_alt: "Uighur",
        name_ja: "\u30A6\u30A4\u30B0\u30EB\u8A9E",
        name_native: "\u0626\u06C7\u064A\u063A\u06C7\u0631\u0686\u06D5",
        greeting: "\u064A\u0627\u062E\u0634\u0649\u0645\u06C7\u0633\u0649\u0632!"
    },
    {
        code: "uk",
        name_en: "Ukrainian",
        name_ja: "\u30A6\u30AF\u30E9\u30A4\u30CA\u8A9E",
        name_native: "\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430",
        greeting: "\u041F\u0440\u0438\u0432\u0456\u0442!"
    },
    {
        code: "ur",
        name_en: "Urdu",
        name_ja: "\u30A6\u30EB\u30C9\u30A5\u30FC\u8A9E",
        name_native: "\u0627\u0631\u062F\u0648",
        greeting: "\u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u06CC\u06A9\u0645!"
    },
    {
        code: "uz",
        name_en: "Uzbek",
        name_ja: "\u30A6\u30BA\u30D9\u30AF\u8A9E",
        name_native: "O\u2018zbek",
        greeting: "Salom!"
    },
    {
        code: "ve",
        name_en: "Venda",
        name_ja: "\u30F4\u30A7\u30F3\u30C0\u8A9E",
        name_native: "Tshiven\u1E13a",
        greeting: "Ndaa! / Aa!"
    },
    {
        code: "vi",
        name_en: "Vietnamese",
        name_ja: "\u30D9\u30C8\u30CA\u30E0\u8A9E",
        name_native: "Ti\u1EBFng Vi\u1EC7t",
        greeting: "Xin ch\xE0o!"
    },
    {
        code: "vls",
        name_en: "Flemish",
        name_ja: "\u30D5\u30E9\u30DE\u30F3\u8A9E",
        name_native: "Vlaams",
        greeting: "Dag!"
    },
    {
        code: "vo",
        name_en: "Volap\xFCk",
        name_ja: "\u30F4\u30A9\u30E9\u30D4\u30E5\u30AF\u8A9E",
        name_native: "Volap\xFCk",
        greeting: "Glidis!"
    },
    {
        code: "wa",
        name_en: "Walloon",
        name_ja: "\u30EF\u30ED\u30F3\u8A9E",
        name_native: "Walon",
        greeting: "Bondjou!"
    },
    {
        code: "war",
        name_en: "Waray",
        name_ja: "\u30EF\u30E9\u30A4\u8A9E",
        name_native: "Winaray",
        greeting: "Kumusta!"
    },
    {
        code: "wo",
        name_en: "Wolof",
        name_ja: "\u30A6\u30A9\u30ED\u30D5\u8A9E",
        name_native: "Wolof",
        greeting: "Nanga def!"
    },
    {
        code: "xh",
        name_en: "Xhosa",
        name_ja: "\u30B3\u30B5\u8A9E",
        name_native: "IsiXhosa",
        greeting: "Molo!"
    },
    {
        code: "yi",
        name_en: "Yiddish",
        name_ja: "\u30A4\u30C7\u30A3\u30C3\u30B7\u30E5\u8A9E",
        name_native: "\u05D9\u05D9\u05B4\u05D3\u05D9\u05E9",
        greeting: "\u05D4\u05E2\u05DC\u05D0!"
    },
    {
        code: "yo",
        name_en: "Yoruba",
        name_ja: "\u30E8\u30EB\u30D0\u8A9E",
        name_native: "Yor\xF9b\xE1",
        greeting: "B\xE1wo!"
    },
    {
        code: "yue",
        name_en: "Cantonese",
        name_ja: "\u5E83\u6771\u8A9E",
        name_native: "\u7CB5\u8A9E",
        greeting: "\u4F60\u597D\uFF01"
    },
    {
        code: "za",
        name_en: "Zhuang",
        name_ja: "\u30C1\u30EF\u30F3\u8A9E",
        name_native: "Vahcuengh",
        greeting: "Mwngz ndei!"
    },
    {
        code: "zh",
        name_en: "Chinese",
        name_ja: "\u4E2D\u56FD\u8A9E",
        name_alt: "Mandarin",
        name_native: "\u4E2D\u6587",
        greeting: "\u4F60\u597D\uFF01"
    },
    {
        code: "zu",
        name_en: "Zulu",
        name_ja: "\u30BA\u30FC\u30EB\u30FC\u8A9E",
        name_native: "IsiZulu",
        greeting: "Sawubona!"
    }
];
var getLocalizedName = (item, locale) => {
    const nameKey = `name_${locale}`;
    return item[nameKey] ?? item.name_en;
};
var getLanguageName = (code, locale) => {
    const lang = languages.find((l2) => l2.code === code);
    return lang ? getLocalizedName(lang, locale) : code;
};
var getNativeLanguageName = (code) => {
    const lang = languages.find((l2) => l2.code === code);
    return lang?.name_native ?? lang?.name_en ?? code;
};
var getLanguageGreeting = (code) => languages.find((l2) => l2.code === code)?.greeting ?? "";
var languageCodes = new Set(languages.map(({ code }) => code));
var availabilityValues = [
    "weeknights",
    "weekends",
    "weekday_mornings",
    "flexible"
];
var isValidAvailability = (value) => availabilityValues.includes(value);
var formatCurrentTime = (timezone, format = "24hr", locale = "en", now = /* @__PURE__ */ new Date()) => {
    if (!timezone || typeof timezone !== "string")
        return "";
    try {
        const formatter = new Intl.DateTimeFormat(locale, {
            timeZone: timezone,
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: format === "12hr" ? "h12" : "h23"
        });
        return formatter.format(now);
    }
    catch {
        return "";
    }
};
// ../../../node_modules/use-intl/dist/esm/production/initializeConfig-JxT5lzW-.js
var import_intl_messageformat = __toESM(require_intl_messageformat(), 1);
var import_react = __toESM(require_react(), 1);
var import_fast_memoize = __toESM(require_fast_memoize(), 1);
var a = class extends Error {
    constructor(e2, t3) {
        let r2 = e2;
        t3 && (r2 += ": " + t3), super(r2), this.code = e2, t3 && (this.originalMessage = t3);
    }
};
var s = (function (e2) {
    return e2.MISSING_MESSAGE = "MISSING_MESSAGE", e2.MISSING_FORMAT = "MISSING_FORMAT", e2.ENVIRONMENT_FALLBACK = "ENVIRONMENT_FALLBACK", e2.INSUFFICIENT_PATH = "INSUFFICIENT_PATH", e2.INVALID_MESSAGE = "INVALID_MESSAGE", e2.INVALID_KEY = "INVALID_KEY", e2.FORMATTING_ERROR = "FORMATTING_ERROR", e2;
})(s || {});
function i(...e2) {
    return e2.filter(Boolean).join(".");
}
function u(e2) {
    return i(e2.namespace, e2.key);
}
function c(e2) {
    console.error(e2);
}
function m() {
    return { dateTime: {}, number: {}, message: {}, relativeTime: {}, pluralRules: {}, list: {}, displayNames: {} };
}
function f(e2, t3) {
    return (0, import_fast_memoize.memoize)(e2, { cache: (r2 = t3, { create: () => ({ get: (e3) => r2[e3], set(e3, t4) {
                    r2[e3] = t4;
                } }) }), strategy: import_fast_memoize.strategies.variadic });
    var r2;
}
function l(e2, t3) {
    return f(((...t4) => new e2(...t4)), t3);
}
function g(e2) {
    return { getDateTimeFormat: l(Intl.DateTimeFormat, e2.dateTime), getNumberFormat: l(Intl.NumberFormat, e2.number), getPluralRules: l(Intl.PluralRules, e2.pluralRules), getRelativeTimeFormat: l(Intl.RelativeTimeFormat, e2.relativeTime), getListFormat: l(Intl.ListFormat, e2.list), getDisplayNames: l(Intl.DisplayNames, e2.displayNames) };
}
function I(e2, t3, r2, n2) {
    const o2 = i(n2, r2);
    if (!t3)
        throw new Error(o2);
    let a2 = t3;
    return r2.split(".").forEach(((t4) => {
        const r3 = a2[t4];
        if (null == t4 || null == r3)
            throw new Error(o2 + ` (${e2})`);
        a2 = r3;
    })), a2;
}
function E(n2) {
    const o2 = (function (e2, t3, r2, n3 = c) {
        try {
            if (!t3)
                throw new Error(void 0);
            const n4 = r2 ? I(e2, t3, r2) : t3;
            if (!n4)
                throw new Error(r2);
            return n4;
        }
        catch (e3) {
            const t4 = new a(s.MISSING_MESSAGE, e3.message);
            return n3(t4), t4;
        }
    })(n2.locale, n2.messages, n2.namespace, n2.onError);
    return (function ({ cache: n3, formats: o3, formatters: i2, getMessageFallback: c2 = u, locale: m3, messagesOrError: l2, namespace: g2, onError: E2, timeZone: S2 }) {
        const T = l2 instanceof a;
        function N2(e2, t3, r2) {
            const n4 = new a(t3, r2);
            return E2(n4), c2({ error: n4, key: e2, namespace: g2 });
        }
        function y2(a2, u2, E3) {
            if (T)
                return c2({ error: l2, key: a2, namespace: g2 });
            const y3 = l2;
            let A2, M;
            try {
                A2 = I(m3, y3, a2, g2);
            }
            catch (e2) {
                return N2(a2, s.MISSING_MESSAGE, e2.message);
            }
            if ("object" == typeof A2) {
                let e2, t3;
                return e2 = Array.isArray(A2) ? s.INVALID_MESSAGE : s.INSUFFICIENT_PATH, N2(a2, e2, t3);
            }
            const F2 = (function (e2, t3) {
                return t3 || /'[{}]/.test(e2) ? void 0 : e2;
            })(A2, u2);
            if (F2)
                return F2;
            i2.getMessageFormat || (i2.getMessageFormat = (function (t3, r2) {
                return f(((...t4) => new import_intl_messageformat.IntlMessageFormat(t4[0], t4[1], t4[2], { formatters: r2, ...t4[3] })), t3.message);
            })(n3, i2));
            try {
                M = i2.getMessageFormat(A2, m3, (function (t3, r2, n4) {
                    const o4 = import_intl_messageformat.IntlMessageFormat.formats.date, a3 = import_intl_messageformat.IntlMessageFormat.formats.time, s2 = { ...t3?.dateTime, ...r2?.dateTime }, i3 = { date: { ...o4, ...s2 }, time: { ...a3, ...s2 }, number: { ...t3?.number, ...r2?.number } };
                    return n4 && ["date", "time"].forEach(((e2) => {
                        const t4 = i3[e2];
                        for (const [e3, r3] of Object.entries(t4))
                            t4[e3] = { timeZone: n4, ...r3 };
                    })), i3;
                })(o3, E3, S2), { formatters: { ...i2, getDateTimeFormat: (e2, t3) => i2.getDateTimeFormat(e2, { timeZone: S2, ...t3 }) } });
            }
            catch (e2) {
                const t3 = e2;
                return N2(a2, s.INVALID_MESSAGE, t3.message);
            }
            try {
                const e2 = M.format(u2 ? (function (e3) {
                    const n4 = {};
                    return Object.keys(e3).forEach(((o4) => {
                        let a3 = 0;
                        const s2 = e3[o4];
                        let i3;
                        i3 = "function" == typeof s2 ? (e4) => {
                            const n5 = s2(e4);
                            return (0, import_react.isValidElement)(n5) ? (0, import_react.cloneElement)(n5, { key: o4 + a3++ }) : n5;
                        } : s2, n4[o4] = i3;
                    })), n4;
                })(u2) : u2);
                if (null == e2)
                    throw new Error(void 0);
                return (0, import_react.isValidElement)(e2) || Array.isArray(e2) || "string" == typeof e2 ? e2 : String(e2);
            }
            catch (e2) {
                return N2(a2, s.FORMATTING_ERROR, e2.message);
            }
        }
        function A(e2, t3, r2) {
            const n4 = y2(e2, t3, r2);
            return "string" != typeof n4 ? N2(e2, s.INVALID_MESSAGE, void 0) : n4;
        }
        return A.rich = y2, A.markup = (e2, t3, r2) => y2(e2, t3, r2), A.raw = (e2) => {
            if (T)
                return c2({ error: l2, key: e2, namespace: g2 });
            const t3 = l2;
            try {
                return I(m3, t3, e2, g2);
            }
            catch (t4) {
                return N2(e2, s.MISSING_MESSAGE, t4.message);
            }
        }, A.has = (e2) => {
            if (T)
                return false;
            try {
                return I(m3, l2, e2, g2), true;
            }
            catch {
                return false;
            }
        }, A;
    })({ ...n2, messagesOrError: o2 });
}
function S(e2, t3) {
    return e2 === t3 ? void 0 : e2.slice((t3 + ".").length);
}
var N = 86400;
var y = 7 * N;
var F = 365 * N;
// ../../../node_modules/use-intl/dist/esm/production/core.js
function m2({ _cache: a2 = m(), _formatters: i2 = g(a2), getMessageFallback: m3 = u, messages: c2, namespace: f3, onError: g2 = c, ...l2 }) {
    return (function ({ messages: a3, namespace: r2, ...t3 }, o2) {
        return a3 = a3[o2], r2 = S(r2, o2), E({ ...t3, messages: a3, namespace: r2 });
    })({ ...l2, onError: g2, cache: a2, formatters: i2, getMessageFallback: m3, messages: { "!": c2 }, namespace: f3 ? `!.${f3}` : "!" }, "!");
}
// src/constants/availability.ts
var PRESET_PATTERNS = {
    weeknights: { days: "weekdays", from: "18:00", to: "22:00" },
    weekday_mornings: { days: "weekdays", from: "06:00", to: "09:00" },
    weekends: { days: "weekends", from: "10:00", to: "18:00" },
    flexible: { days: "any", from: "18:00", to: "22:00", anyTime: true }
};
var availabilityPresetToPattern = (preset) => ({
    ...PRESET_PATTERNS[preset]
});
// src/constants/countries.ts
var countries = [
    { code: "AF", name_en: "Afghanistan", name_ja: "\u30A2\u30D5\u30AC\u30CB\u30B9\u30BF\u30F3" },
    { code: "AX", name_en: "\xC5land Islands", name_ja: "\u30AA\u30FC\u30E9\u30F3\u30C9\u8AF8\u5CF6" },
    { code: "AL", name_en: "Albania", name_ja: "\u30A2\u30EB\u30D0\u30CB\u30A2" },
    { code: "DZ", name_en: "Algeria", name_ja: "\u30A2\u30EB\u30B8\u30A7\u30EA\u30A2" },
    { code: "AS", name_en: "American Samoa", name_ja: "\u30A2\u30E1\u30EA\u30AB\u9818\u30B5\u30E2\u30A2" },
    { code: "AD", name_en: "Andorra", name_ja: "\u30A2\u30F3\u30C9\u30E9" },
    { code: "AO", name_en: "Angola", name_ja: "\u30A2\u30F3\u30B4\u30E9" },
    { code: "AI", name_en: "Anguilla", name_ja: "\u30A2\u30F3\u30AE\u30E9" },
    { code: "AQ", name_en: "Antarctica", name_ja: "\u5357\u6975" },
    {
        code: "AG",
        name_en: "Antigua and Barbuda",
        name_ja: "\u30A2\u30F3\u30C6\u30A3\u30B0\u30A2\u30FB\u30D0\u30FC\u30D6\u30FC\u30C0"
    },
    { code: "AR", name_en: "Argentina", name_ja: "\u30A2\u30EB\u30BC\u30F3\u30C1\u30F3" },
    { code: "AM", name_en: "Armenia", name_ja: "\u30A2\u30EB\u30E1\u30CB\u30A2" },
    { code: "AW", name_en: "Aruba", name_ja: "\u30A2\u30EB\u30D0" },
    { code: "AU", name_en: "Australia", name_ja: "\u30AA\u30FC\u30B9\u30C8\u30E9\u30EA\u30A2" },
    { code: "AT", name_en: "Austria", name_ja: "\u30AA\u30FC\u30B9\u30C8\u30EA\u30A2" },
    { code: "AZ", name_en: "Azerbaijan", name_ja: "\u30A2\u30BC\u30EB\u30D0\u30A4\u30B8\u30E3\u30F3" },
    { code: "BS", name_en: "Bahamas", name_ja: "\u30D0\u30CF\u30DE" },
    { code: "BH", name_en: "Bahrain", name_ja: "\u30D0\u30FC\u30EC\u30FC\u30F3" },
    { code: "BD", name_en: "Bangladesh", name_ja: "\u30D0\u30F3\u30B0\u30E9\u30C7\u30B7\u30E5" },
    { code: "BB", name_en: "Barbados", name_ja: "\u30D0\u30EB\u30D0\u30C9\u30B9" },
    { code: "BY", name_en: "Belarus", name_ja: "\u30D9\u30E9\u30EB\u30FC\u30B7" },
    { code: "BE", name_en: "Belgium", name_ja: "\u30D9\u30EB\u30AE\u30FC" },
    { code: "BZ", name_en: "Belize", name_ja: "\u30D9\u30EA\u30FC\u30BA" },
    { code: "BJ", name_en: "Benin", name_ja: "\u30D9\u30CA\u30F3" },
    { code: "BM", name_en: "Bermuda", name_ja: "\u30D0\u30DF\u30E5\u30FC\u30C0" },
    { code: "BT", name_en: "Bhutan", name_ja: "\u30D6\u30FC\u30BF\u30F3" },
    { code: "BO", name_en: "Bolivia", name_ja: "\u30DC\u30EA\u30D3\u30A2" },
    {
        code: "BA",
        name_en: "Bosnia and Herzegovina",
        name_ja: "\u30DC\u30B9\u30CB\u30A2\u30FB\u30D8\u30EB\u30C4\u30A7\u30B4\u30D3\u30CA"
    },
    { code: "BW", name_en: "Botswana", name_ja: "\u30DC\u30C4\u30EF\u30CA" },
    { code: "BV", name_en: "Bouvet Island", name_ja: "\u30D6\u30FC\u30D9\u5CF6" },
    { code: "BR", name_en: "Brazil", name_ja: "\u30D6\u30E9\u30B8\u30EB" },
    {
        code: "IO",
        name_en: "British Indian Ocean Territory",
        name_ja: "\u30A4\u30AE\u30EA\u30B9\u9818\u30A4\u30F3\u30C9\u6D0B\u5730\u57DF"
    },
    {
        code: "BN",
        name_en: "Brunei",
        name_alt: "Brunei Darussalam",
        name_ja: "\u30D6\u30EB\u30CD\u30A4"
    },
    { code: "BG", name_en: "Bulgaria", name_ja: "\u30D6\u30EB\u30AC\u30EA\u30A2" },
    { code: "BF", name_en: "Burkina Faso", name_ja: "\u30D6\u30EB\u30AD\u30CA\u30D5\u30A1\u30BD" },
    { code: "BI", name_en: "Burundi", name_ja: "\u30D6\u30EB\u30F3\u30B8" },
    { code: "KH", name_en: "Cambodia", name_ja: "\u30AB\u30F3\u30DC\u30B8\u30A2" },
    { code: "CM", name_en: "Cameroon", name_ja: "\u30AB\u30E1\u30EB\u30FC\u30F3" },
    { code: "CA", name_en: "Canada", name_ja: "\u30AB\u30CA\u30C0" },
    {
        code: "CV",
        name_en: "Cabo Verde",
        name_ja: "\u30AB\u30FC\u30DC\u30D9\u30EB\u30C7",
        name_alt: "Cape Verde"
    },
    { code: "KY", name_en: "Cayman Islands", name_ja: "\u30B1\u30A4\u30DE\u30F3\u8AF8\u5CF6" },
    {
        code: "CF",
        name_en: "Central African Republic",
        name_ja: "\u4E2D\u592E\u30A2\u30D5\u30EA\u30AB\u5171\u548C\u56FD"
    },
    { code: "TD", name_en: "Chad", name_ja: "\u30C1\u30E3\u30C9" },
    { code: "CL", name_en: "Chile", name_ja: "\u30C1\u30EA" },
    { code: "CN", name_en: "China", name_ja: "\u4E2D\u56FD" },
    { code: "CX", name_en: "Christmas Island", name_ja: "\u30AF\u30EA\u30B9\u30DE\u30B9\u5CF6" },
    {
        code: "CC",
        name_en: "Cocos (Keeling) Islands",
        name_ja: "\u30B3\u30B3\u30B9\uFF08\u30AD\u30FC\u30EA\u30F3\u30B0\uFF09\u8AF8\u5CF6"
    },
    { code: "CO", name_en: "Colombia", name_ja: "\u30B3\u30ED\u30F3\u30D3\u30A2" },
    { code: "KM", name_en: "Comoros", name_ja: "\u30B3\u30E2\u30ED" },
    { code: "CG", name_en: "Congo (Republic)", name_ja: "\u30B3\u30F3\u30B4\u5171\u548C\u56FD" },
    {
        code: "CD",
        name_en: "Congo (DRC)",
        name_alt: "Congo, Democratic Republic",
        name_ja: "\u30B3\u30F3\u30B4\u6C11\u4E3B\u5171\u548C\u56FD"
    },
    { code: "CK", name_en: "Cook Islands", name_ja: "\u30AF\u30C3\u30AF\u8AF8\u5CF6" },
    { code: "CR", name_en: "Costa Rica", name_ja: "\u30B3\u30B9\u30BF\u30EA\u30AB" },
    { code: "CI", name_en: "C\xF4te d'Ivoire", name_ja: "\u30B3\u30FC\u30C8\u30B8\u30DC\u30EF\u30FC\u30EB" },
    { code: "HR", name_en: "Croatia", name_ja: "\u30AF\u30ED\u30A2\u30C1\u30A2" },
    { code: "CU", name_en: "Cuba", name_ja: "\u30AD\u30E5\u30FC\u30D0" },
    { code: "CY", name_en: "Cyprus", name_ja: "\u30AD\u30D7\u30ED\u30B9" },
    {
        code: "CZ",
        name_en: "Czechia",
        name_ja: "\u30C1\u30A7\u30B3",
        name_alt: "Czech Republic"
    },
    { code: "DK", name_en: "Denmark", name_ja: "\u30C7\u30F3\u30DE\u30FC\u30AF" },
    { code: "DJ", name_en: "Djibouti", name_ja: "\u30B8\u30D6\u30C1" },
    { code: "DM", name_en: "Dominica", name_ja: "\u30C9\u30DF\u30CB\u30AB\u56FD" },
    { code: "DO", name_en: "Dominican Republic", name_ja: "\u30C9\u30DF\u30CB\u30AB\u5171\u548C\u56FD" },
    { code: "EC", name_en: "Ecuador", name_ja: "\u30A8\u30AF\u30A2\u30C9\u30EB" },
    { code: "EG", name_en: "Egypt", name_ja: "\u30A8\u30B8\u30D7\u30C8" },
    { code: "SV", name_en: "El Salvador", name_ja: "\u30A8\u30EB\u30B5\u30EB\u30D0\u30C9\u30EB" },
    { code: "GQ", name_en: "Equatorial Guinea", name_ja: "\u8D64\u9053\u30AE\u30CB\u30A2" },
    { code: "ER", name_en: "Eritrea", name_ja: "\u30A8\u30EA\u30C8\u30EA\u30A2" },
    { code: "EE", name_en: "Estonia", name_ja: "\u30A8\u30B9\u30C8\u30CB\u30A2" },
    { code: "ET", name_en: "Ethiopia", name_ja: "\u30A8\u30C1\u30AA\u30D4\u30A2" },
    {
        code: "FK",
        name_en: "Falkland Islands (Malvinas)",
        name_ja: "\u30D5\u30A9\u30FC\u30AF\u30E9\u30F3\u30C9\uFF08\u30DE\u30EB\u30D3\u30CA\u30B9\uFF09\u8AF8\u5CF6"
    },
    { code: "FO", name_en: "Faroe Islands", name_ja: "\u30D5\u30A7\u30ED\u30FC\u8AF8\u5CF6" },
    { code: "FJ", name_en: "Fiji", name_ja: "\u30D5\u30A3\u30B8\u30FC" },
    { code: "FI", name_en: "Finland", name_ja: "\u30D5\u30A3\u30F3\u30E9\u30F3\u30C9" },
    { code: "FR", name_en: "France", name_ja: "\u30D5\u30E9\u30F3\u30B9" },
    { code: "GF", name_en: "French Guiana", name_ja: "\u30D5\u30E9\u30F3\u30B9\u9818\u30AE\u30A2\u30CA" },
    { code: "PF", name_en: "French Polynesia", name_ja: "\u30D5\u30E9\u30F3\u30B9\u9818\u30DD\u30EA\u30CD\u30B7\u30A2" },
    {
        code: "TF",
        name_en: "French Southern Territories",
        name_ja: "\u30D5\u30E9\u30F3\u30B9\u9818\u5357\u65B9\u30FB\u5357\u6975\u5730\u57DF"
    },
    { code: "GA", name_en: "Gabon", name_ja: "\u30AC\u30DC\u30F3" },
    { code: "GM", name_en: "Gambia", name_ja: "\u30AC\u30F3\u30D3\u30A2" },
    { code: "GE", name_en: "Georgia", name_ja: "\u30B8\u30E7\u30FC\u30B8\u30A2" },
    { code: "DE", name_en: "Germany", name_ja: "\u30C9\u30A4\u30C4" },
    { code: "GH", name_en: "Ghana", name_ja: "\u30AC\u30FC\u30CA" },
    { code: "GI", name_en: "Gibraltar", name_ja: "\u30B8\u30D6\u30E9\u30EB\u30BF\u30EB" },
    { code: "GR", name_en: "Greece", name_ja: "\u30AE\u30EA\u30B7\u30E3" },
    { code: "GL", name_en: "Greenland", name_ja: "\u30B0\u30EA\u30FC\u30F3\u30E9\u30F3\u30C9" },
    { code: "GD", name_en: "Grenada", name_ja: "\u30B0\u30EC\u30CA\u30C0" },
    { code: "GP", name_en: "Guadeloupe", name_ja: "\u30B0\u30A2\u30C9\u30EB\u30FC\u30D7" },
    { code: "GU", name_en: "Guam", name_ja: "\u30B0\u30A2\u30E0" },
    { code: "GT", name_en: "Guatemala", name_ja: "\u30B0\u30A2\u30C6\u30DE\u30E9" },
    { code: "GG", name_en: "Guernsey", name_ja: "\u30AC\u30FC\u30F3\u30B8\u30FC" },
    { code: "GN", name_en: "Guinea", name_ja: "\u30AE\u30CB\u30A2" },
    { code: "GW", name_en: "Guinea-Bissau", name_ja: "\u30AE\u30CB\u30A2\u30D3\u30B5\u30A6" },
    { code: "GY", name_en: "Guyana", name_ja: "\u30AC\u30A4\u30A2\u30CA" },
    { code: "HT", name_en: "Haiti", name_ja: "\u30CF\u30A4\u30C1" },
    {
        code: "HM",
        name_en: "Heard Island & Mcdonald Islands",
        name_ja: "\u30CF\u30FC\u30C9\u5CF6\u30FB\u30DE\u30AF\u30C9\u30CA\u30EB\u30C9\u8AF8\u5CF6"
    },
    {
        code: "VA",
        name_en: "Vatican City",
        name_alt: "Holy See (Vatican City State)",
        name_ja: "\u30D0\u30C1\u30AB\u30F3\u5E02\u56FD"
    },
    { code: "HN", name_en: "Honduras", name_ja: "\u30DB\u30F3\u30B8\u30E5\u30E9\u30B9" },
    { code: "HK", name_en: "Hong Kong", name_ja: "\u9999\u6E2F" },
    { code: "HU", name_en: "Hungary", name_ja: "\u30CF\u30F3\u30AC\u30EA\u30FC" },
    { code: "IS", name_en: "Iceland", name_ja: "\u30A2\u30A4\u30B9\u30E9\u30F3\u30C9" },
    { code: "IN", name_en: "India", name_ja: "\u30A4\u30F3\u30C9" },
    { code: "ID", name_en: "Indonesia", name_ja: "\u30A4\u30F3\u30C9\u30CD\u30B7\u30A2" },
    {
        code: "IR",
        name_en: "Iran",
        name_alt: "Iran, Islamic Republic Of",
        name_ja: "\u30A4\u30E9\u30F3"
    },
    { code: "IQ", name_en: "Iraq", name_ja: "\u30A4\u30E9\u30AF" },
    { code: "IE", name_en: "Ireland", name_ja: "\u30A2\u30A4\u30EB\u30E9\u30F3\u30C9" },
    { code: "IM", name_en: "Isle of Man", name_ja: "\u30DE\u30F3\u5CF6" },
    { code: "IL", name_en: "Israel", name_ja: "\u30A4\u30B9\u30E9\u30A8\u30EB" },
    { code: "IT", name_en: "Italy", name_ja: "\u30A4\u30BF\u30EA\u30A2" },
    { code: "JM", name_en: "Jamaica", name_ja: "\u30B8\u30E3\u30DE\u30A4\u30AB" },
    { code: "JP", name_en: "Japan", name_ja: "\u65E5\u672C" },
    { code: "JE", name_en: "Jersey", name_ja: "\u30B8\u30E3\u30FC\u30B8\u30FC" },
    { code: "JO", name_en: "Jordan", name_ja: "\u30E8\u30EB\u30C0\u30F3" },
    { code: "KZ", name_en: "Kazakhstan", name_ja: "\u30AB\u30B6\u30D5\u30B9\u30BF\u30F3" },
    { code: "KE", name_en: "Kenya", name_ja: "\u30B1\u30CB\u30A2" },
    { code: "KI", name_en: "Kiribati", name_ja: "\u30AD\u30EA\u30D0\u30B9" },
    { code: "KR", name_en: "South Korea", name_ja: "\u97D3\u56FD" },
    { code: "XK", name_en: "Kosovo", name_ja: "\u30B3\u30BD\u30DC" },
    { code: "KW", name_en: "Kuwait", name_ja: "\u30AF\u30A6\u30A7\u30FC\u30C8" },
    { code: "KG", name_en: "Kyrgyzstan", name_ja: "\u30AD\u30EB\u30AE\u30B9" },
    {
        code: "LA",
        name_en: "Laos",
        name_alt: "Lao People's Democratic Republic",
        name_ja: "\u30E9\u30AA\u30B9"
    },
    { code: "LV", name_en: "Latvia", name_ja: "\u30E9\u30C8\u30D3\u30A2" },
    { code: "LB", name_en: "Lebanon", name_ja: "\u30EC\u30D0\u30CE\u30F3" },
    { code: "LS", name_en: "Lesotho", name_ja: "\u30EC\u30BD\u30C8" },
    { code: "LR", name_en: "Liberia", name_ja: "\u30EA\u30D9\u30EA\u30A2" },
    {
        code: "LY",
        name_en: "Libya",
        name_alt: "Libyan Arab Jamahiriya",
        name_ja: "\u30EA\u30D3\u30A2"
    },
    { code: "LI", name_en: "Liechtenstein", name_ja: "\u30EA\u30D2\u30C6\u30F3\u30B7\u30E5\u30BF\u30A4\u30F3" },
    { code: "LT", name_en: "Lithuania", name_ja: "\u30EA\u30C8\u30A2\u30CB\u30A2" },
    { code: "LU", name_en: "Luxembourg", name_ja: "\u30EB\u30AF\u30BB\u30F3\u30D6\u30EB\u30AF" },
    { code: "MO", name_en: "Macao", name_ja: "\u30DE\u30AB\u30AA" },
    { code: "MK", name_en: "North Macedonia", name_ja: "\u5317\u30DE\u30B1\u30C9\u30CB\u30A2" },
    { code: "MG", name_en: "Madagascar", name_ja: "\u30DE\u30C0\u30AC\u30B9\u30AB\u30EB" },
    { code: "MW", name_en: "Malawi", name_ja: "\u30DE\u30E9\u30A6\u30A4" },
    { code: "MY", name_en: "Malaysia", name_ja: "\u30DE\u30EC\u30FC\u30B7\u30A2" },
    { code: "MV", name_en: "Maldives", name_ja: "\u30E2\u30EB\u30C7\u30A3\u30D6" },
    { code: "ML", name_en: "Mali", name_ja: "\u30DE\u30EA" },
    { code: "MT", name_en: "Malta", name_ja: "\u30DE\u30EB\u30BF" },
    { code: "MH", name_en: "Marshall Islands", name_ja: "\u30DE\u30FC\u30B7\u30E3\u30EB\u8AF8\u5CF6" },
    { code: "MQ", name_en: "Martinique", name_ja: "\u30DE\u30EB\u30C6\u30A3\u30CB\u30FC\u30AF" },
    { code: "MR", name_en: "Mauritania", name_ja: "\u30E2\u30FC\u30EA\u30BF\u30CB\u30A2" },
    { code: "MU", name_en: "Mauritius", name_ja: "\u30E2\u30FC\u30EA\u30B7\u30E3\u30B9" },
    { code: "YT", name_en: "Mayotte", name_ja: "\u30DE\u30E8\u30C3\u30C8" },
    { code: "MX", name_en: "Mexico", name_ja: "\u30E1\u30AD\u30B7\u30B3" },
    {
        code: "FM",
        name_en: "Micronesia",
        name_alt: "Micronesia, Federated States Of",
        name_ja: "\u30DF\u30AF\u30ED\u30CD\u30B7\u30A2\u9023\u90A6"
    },
    { code: "MD", name_en: "Moldova", name_ja: "\u30E2\u30EB\u30C9\u30D0" },
    { code: "MC", name_en: "Monaco", name_ja: "\u30E2\u30CA\u30B3" },
    { code: "MN", name_en: "Mongolia", name_ja: "\u30E2\u30F3\u30B4\u30EB" },
    { code: "ME", name_en: "Montenegro", name_ja: "\u30E2\u30F3\u30C6\u30CD\u30B0\u30ED" },
    { code: "MS", name_en: "Montserrat", name_ja: "\u30E2\u30F3\u30C8\u30BB\u30E9\u30C8" },
    { code: "MA", name_en: "Morocco", name_ja: "\u30E2\u30ED\u30C3\u30B3" },
    { code: "MZ", name_en: "Mozambique", name_ja: "\u30E2\u30B6\u30F3\u30D3\u30FC\u30AF" },
    { code: "MM", name_en: "Myanmar", name_ja: "\u30DF\u30E3\u30F3\u30DE\u30FC", name_alt: "Burma" },
    { code: "NA", name_en: "Namibia", name_ja: "\u30CA\u30DF\u30D3\u30A2" },
    { code: "NR", name_en: "Nauru", name_ja: "\u30CA\u30A6\u30EB" },
    { code: "NP", name_en: "Nepal", name_ja: "\u30CD\u30D1\u30FC\u30EB" },
    { code: "NL", name_en: "Netherlands", name_ja: "\u30AA\u30E9\u30F3\u30C0" },
    { code: "NC", name_en: "New Caledonia", name_ja: "\u30CB\u30E5\u30FC\u30AB\u30EC\u30C9\u30CB\u30A2" },
    { code: "NZ", name_en: "New Zealand", name_ja: "\u30CB\u30E5\u30FC\u30B8\u30FC\u30E9\u30F3\u30C9" },
    { code: "NI", name_en: "Nicaragua", name_ja: "\u30CB\u30AB\u30E9\u30B0\u30A2" },
    { code: "NE", name_en: "Niger", name_ja: "\u30CB\u30B8\u30A7\u30FC\u30EB" },
    { code: "NG", name_en: "Nigeria", name_ja: "\u30CA\u30A4\u30B8\u30A7\u30EA\u30A2" },
    { code: "NU", name_en: "Niue", name_ja: "\u30CB\u30A6\u30A8" },
    { code: "NF", name_en: "Norfolk Island", name_ja: "\u30CE\u30FC\u30D5\u30A9\u30FC\u30AF\u5CF6" },
    {
        code: "MP",
        name_en: "Northern Mariana Islands",
        name_ja: "\u5317\u30DE\u30EA\u30A2\u30CA\u8AF8\u5CF6"
    },
    { code: "NO", name_en: "Norway", name_ja: "\u30CE\u30EB\u30A6\u30A7\u30FC" },
    { code: "OM", name_en: "Oman", name_ja: "\u30AA\u30DE\u30FC\u30F3" },
    { code: "PK", name_en: "Pakistan", name_ja: "\u30D1\u30AD\u30B9\u30BF\u30F3" },
    { code: "PW", name_en: "Palau", name_ja: "\u30D1\u30E9\u30AA" },
    {
        code: "PS",
        name_en: "Palestine",
        name_alt: "Palestinian Territory, Occupied",
        name_ja: "\u30D1\u30EC\u30B9\u30C1\u30CA"
    },
    { code: "PA", name_en: "Panama", name_ja: "\u30D1\u30CA\u30DE" },
    { code: "PG", name_en: "Papua New Guinea", name_ja: "\u30D1\u30D7\u30A2\u30CB\u30E5\u30FC\u30AE\u30CB\u30A2" },
    { code: "PY", name_en: "Paraguay", name_ja: "\u30D1\u30E9\u30B0\u30A2\u30A4" },
    { code: "PE", name_en: "Peru", name_ja: "\u30DA\u30EB\u30FC" },
    { code: "PH", name_en: "Philippines", name_ja: "\u30D5\u30A3\u30EA\u30D4\u30F3" },
    { code: "PN", name_en: "Pitcairn", name_ja: "\u30D4\u30C8\u30B1\u30A2\u30F3" },
    { code: "PL", name_en: "Poland", name_ja: "\u30DD\u30FC\u30E9\u30F3\u30C9" },
    { code: "PT", name_en: "Portugal", name_ja: "\u30DD\u30EB\u30C8\u30AC\u30EB" },
    { code: "PR", name_en: "Puerto Rico", name_ja: "\u30D7\u30A8\u30EB\u30C8\u30EA\u30B3" },
    { code: "QA", name_en: "Qatar", name_ja: "\u30AB\u30BF\u30FC\u30EB" },
    { code: "RE", name_en: "R\xE9union", name_ja: "\u30EC\u30E6\u30CB\u30AA\u30F3" },
    { code: "RO", name_en: "Romania", name_ja: "\u30EB\u30FC\u30DE\u30CB\u30A2" },
    {
        code: "RU",
        name_en: "Russia",
        name_alt: "Russian Federation",
        name_ja: "\u30ED\u30B7\u30A2"
    },
    { code: "RW", name_en: "Rwanda", name_ja: "\u30EB\u30EF\u30F3\u30C0" },
    { code: "BL", name_en: "Saint Barthelemy", name_ja: "\u30B5\u30F3\u30FB\u30D0\u30EB\u30C6\u30EB\u30DF\u30FC" },
    { code: "SH", name_en: "Saint Helena", name_ja: "\u30BB\u30F3\u30C8\u30D8\u30EC\u30CA" },
    {
        code: "KN",
        name_en: "Saint Kitts and Nevis",
        name_ja: "\u30BB\u30F3\u30C8\u30AF\u30EA\u30B9\u30C8\u30D5\u30A1\u30FC\u30FB\u30CD\u30FC\u30F4\u30A3\u30B9"
    },
    { code: "LC", name_en: "Saint Lucia", name_ja: "\u30BB\u30F3\u30C8\u30EB\u30B7\u30A2" },
    { code: "MF", name_en: "Saint Martin", name_ja: "\u30B5\u30F3\u30FB\u30DE\u30EB\u30BF\u30F3" },
    {
        code: "PM",
        name_en: "Saint Pierre and Miquelon",
        name_ja: "\u30B5\u30F3\u30D4\u30A8\u30FC\u30EB\u5CF6\u30FB\u30DF\u30AF\u30ED\u30F3\u5CF6"
    },
    {
        code: "VC",
        name_en: "Saint Vincent and the Grenadines",
        name_alt: "Saint Vincent And Grenadines",
        name_ja: "\u30BB\u30F3\u30C8\u30D3\u30F3\u30BB\u30F3\u30C8\u304A\u3088\u3073\u30B0\u30EC\u30CA\u30C7\u30A3\u30FC\u30F3\u8AF8\u5CF6"
    },
    { code: "WS", name_en: "Samoa", name_ja: "\u30B5\u30E2\u30A2" },
    { code: "SM", name_en: "San Marino", name_ja: "\u30B5\u30F3\u30DE\u30EA\u30CE" },
    {
        code: "ST",
        name_en: "S\xE3o Tom\xE9 and Pr\xEDncipe",
        name_ja: "\u30B5\u30F3\u30C8\u30E1\u30FB\u30D7\u30EA\u30F3\u30B7\u30DA"
    },
    { code: "SA", name_en: "Saudi Arabia", name_ja: "\u30B5\u30A6\u30B8\u30A2\u30E9\u30D3\u30A2" },
    { code: "SN", name_en: "Senegal", name_ja: "\u30BB\u30CD\u30AC\u30EB" },
    { code: "RS", name_en: "Serbia", name_ja: "\u30BB\u30EB\u30D3\u30A2" },
    { code: "SC", name_en: "Seychelles", name_ja: "\u30BB\u30FC\u30B7\u30A7\u30EB" },
    { code: "SL", name_en: "Sierra Leone", name_ja: "\u30B7\u30A8\u30E9\u30EC\u30AA\u30CD" },
    { code: "SG", name_en: "Singapore", name_ja: "\u30B7\u30F3\u30AC\u30DD\u30FC\u30EB" },
    { code: "SK", name_en: "Slovakia", name_ja: "\u30B9\u30ED\u30D0\u30AD\u30A2" },
    { code: "SI", name_en: "Slovenia", name_ja: "\u30B9\u30ED\u30D9\u30CB\u30A2" },
    { code: "SB", name_en: "Solomon Islands", name_ja: "\u30BD\u30ED\u30E2\u30F3\u8AF8\u5CF6" },
    { code: "SO", name_en: "Somalia", name_ja: "\u30BD\u30DE\u30EA\u30A2" },
    { code: "ZA", name_en: "South Africa", name_ja: "\u5357\u30A2\u30D5\u30EA\u30AB" },
    {
        code: "GS",
        name_en: "South Georgia and the South Sandwich Islands",
        name_alt: "South Georgia And Sandwich Isl.",
        name_ja: "\u30B5\u30A6\u30B9\u30B8\u30E7\u30FC\u30B8\u30A2\u30FB\u30B5\u30A6\u30B9\u30B5\u30F3\u30C9\u30A6\u30A3\u30C3\u30C1\u8AF8\u5CF6"
    },
    { code: "SS", name_en: "South Sudan", name_ja: "\u5357\u30B9\u30FC\u30C0\u30F3" },
    { code: "ES", name_en: "Spain", name_ja: "\u30B9\u30DA\u30A4\u30F3" },
    { code: "LK", name_en: "Sri Lanka", name_ja: "\u30B9\u30EA\u30E9\u30F3\u30AB" },
    { code: "SD", name_en: "Sudan", name_ja: "\u30B9\u30FC\u30C0\u30F3" },
    { code: "SR", name_en: "Suriname", name_ja: "\u30B9\u30EA\u30CA\u30E0" },
    {
        code: "SJ",
        name_en: "Svalbard and Jan Mayen",
        name_ja: "\u30B9\u30F4\u30A1\u30FC\u30EB\u30D0\u30EB\u8AF8\u5CF6\u304A\u3088\u3073\u30E4\u30F3\u30DE\u30A4\u30A8\u30F3\u5CF6"
    },
    {
        code: "SZ",
        name_en: "Eswatini",
        name_ja: "\u30A8\u30B9\u30EF\u30C6\u30A3\u30CB",
        name_alt: "Swaziland"
    },
    { code: "SE", name_en: "Sweden", name_ja: "\u30B9\u30A6\u30A7\u30FC\u30C7\u30F3" },
    { code: "CH", name_en: "Switzerland", name_ja: "\u30B9\u30A4\u30B9" },
    {
        code: "SY",
        name_en: "Syria",
        name_alt: "Syrian Arab Republic",
        name_ja: "\u30B7\u30EA\u30A2"
    },
    { code: "TW", name_en: "Taiwan", name_ja: "\u53F0\u6E7E" },
    { code: "TJ", name_en: "Tajikistan", name_ja: "\u30BF\u30B8\u30AD\u30B9\u30BF\u30F3" },
    { code: "TZ", name_en: "Tanzania", name_ja: "\u30BF\u30F3\u30B6\u30CB\u30A2" },
    { code: "TH", name_en: "Thailand", name_ja: "\u30BF\u30A4" },
    { code: "TL", name_en: "Timor-Leste", name_ja: "\u6771\u30C6\u30A3\u30E2\u30FC\u30EB" },
    { code: "TG", name_en: "Togo", name_ja: "\u30C8\u30FC\u30B4" },
    { code: "TK", name_en: "Tokelau", name_ja: "\u30C8\u30B1\u30E9\u30A6" },
    { code: "TO", name_en: "Tonga", name_ja: "\u30C8\u30F3\u30AC" },
    {
        code: "TT",
        name_en: "Trinidad and Tobago",
        name_ja: "\u30C8\u30EA\u30CB\u30C0\u30FC\u30C9\u30FB\u30C8\u30D0\u30B4"
    },
    { code: "TN", name_en: "Tunisia", name_ja: "\u30C1\u30E5\u30CB\u30B8\u30A2" },
    { code: "TR", name_en: "T\xFCrkiye", name_ja: "\u30C8\u30EB\u30B3", name_alt: "Turkey" },
    { code: "TM", name_en: "Turkmenistan", name_ja: "\u30C8\u30EB\u30AF\u30E1\u30CB\u30B9\u30BF\u30F3" },
    {
        code: "TC",
        name_en: "Turks and Caicos Islands",
        name_ja: "\u30BF\u30FC\u30AF\u30B9\u30FB\u30AB\u30A4\u30B3\u30B9\u8AF8\u5CF6"
    },
    { code: "TV", name_en: "Tuvalu", name_ja: "\u30C4\u30D0\u30EB" },
    { code: "UG", name_en: "Uganda", name_ja: "\u30A6\u30AC\u30F3\u30C0" },
    { code: "UA", name_en: "Ukraine", name_ja: "\u30A6\u30AF\u30E9\u30A4\u30CA" },
    { code: "AE", name_en: "United Arab Emirates", name_ja: "\u30A2\u30E9\u30D6\u9996\u9577\u56FD\u9023\u90A6" },
    { code: "GB", name_en: "United Kingdom", name_ja: "\u30A4\u30AE\u30EA\u30B9" },
    { code: "US", name_en: "United States", name_ja: "\u30A2\u30E1\u30EA\u30AB\u5408\u8846\u56FD" },
    {
        code: "UM",
        name_en: "United States Outlying Islands",
        name_ja: "\u5408\u8846\u56FD\u9818\u6709\u5C0F\u96E2\u5CF6"
    },
    { code: "UY", name_en: "Uruguay", name_ja: "\u30A6\u30EB\u30B0\u30A2\u30A4" },
    { code: "UZ", name_en: "Uzbekistan", name_ja: "\u30A6\u30BA\u30D9\u30AD\u30B9\u30BF\u30F3" },
    { code: "VU", name_en: "Vanuatu", name_ja: "\u30D0\u30CC\u30A2\u30C4" },
    { code: "VE", name_en: "Venezuela", name_ja: "\u30D9\u30CD\u30BA\u30A8\u30E9" },
    { code: "VN", name_en: "Vietnam", name_alt: "Viet Nam", name_ja: "\u30D9\u30C8\u30CA\u30E0" },
    {
        code: "VG",
        name_en: "British Virgin Islands",
        name_alt: "Virgin Islands, British",
        name_ja: "\u30A4\u30AE\u30EA\u30B9\u9818\u30F4\u30A1\u30FC\u30B8\u30F3\u8AF8\u5CF6"
    },
    {
        code: "VI",
        name_en: "U.S. Virgin Islands",
        name_alt: "Virgin Islands, U.S.",
        name_ja: "\u30A2\u30E1\u30EA\u30AB\u9818\u30F4\u30A1\u30FC\u30B8\u30F3\u8AF8\u5CF6"
    },
    { code: "WF", name_en: "Wallis and Futuna", name_ja: "\u30A6\u30A9\u30EA\u30B9\u30FB\u30D5\u30C4\u30CA" },
    { code: "EH", name_en: "Western Sahara", name_ja: "\u897F\u30B5\u30CF\u30E9" },
    { code: "YE", name_en: "Yemen", name_ja: "\u30A4\u30A8\u30E1\u30F3" },
    { code: "ZM", name_en: "Zambia", name_ja: "\u30B6\u30F3\u30D3\u30A2" },
    { code: "ZW", name_en: "Zimbabwe", name_ja: "\u30B8\u30F3\u30D0\u30D6\u30A8" }
];
var countryOptions = (locale) => {
    const nameKey = `name_${locale}`;
    const fallbackKey = "name_en";
    return countries.map((country) => ({
        label: country[nameKey] ?? country[fallbackKey],
        value: country.code,
        names: Object.entries(country).flatMap(([key, name]) => key.startsWith("name_") ? [name] : [])
    }));
};
// src/lib/defaultTags.json
var defaultTags_default = [
    {
        id: "study-buddy",
        category: "language-learning",
        labelEn: "Study buddies",
        labelJa: "\u52C9\u5F37\u4EF2\u9593",
        readingJa: "\u3079\u3093\u304D\u3087\u3046\u306A\u304B\u307E",
        aliases: ["study partner", "Study buddy"]
    },
    {
        id: "conversation-practice",
        category: "language-learning",
        labelEn: "Speaking practice",
        labelJa: "\u4F1A\u8A71\u7DF4\u7FD2",
        readingJa: "\u304B\u3044\u308F\u308C\u3093\u3057\u3085\u3046",
        aliases: []
    },
    {
        id: "pronunciation",
        category: "language-learning",
        labelEn: "Pronunciation",
        labelJa: "\u767A\u97F3\u7DF4\u7FD2",
        readingJa: "\u306F\u3064\u304A\u3093\u308C\u3093\u3057\u3085\u3046",
        aliases: []
    },
    {
        id: "reading-practice",
        category: "language-learning",
        labelEn: "Reading practice",
        labelJa: "\u8AAD\u89E3\u7DF4\u7FD2",
        readingJa: "\u3069\u3063\u304B\u3044\u308C\u3093\u3057\u3085\u3046",
        aliases: []
    },
    {
        id: "writing-practice",
        category: "language-learning",
        labelEn: "Writing practice",
        labelJa: "\u4F5C\u6587\u7DF4\u7FD2",
        readingJa: "\u3055\u304F\u3076\u3093\u308C\u3093\u3057\u3085\u3046",
        aliases: ["\u4F5C\u6587"]
    },
    {
        id: "listening-practice",
        category: "language-learning",
        labelEn: "Listening practice",
        labelJa: "\u30EA\u30B9\u30CB\u30F3\u30B0\u7DF4\u7FD2",
        readingJa: "\u308A\u3059\u306B\u3093\u3050\u308C\u3093\u3057\u3085\u3046",
        aliases: ["\u30EA\u30B9\u30CB\u30F3\u30B0"]
    },
    {
        id: "vocabulary",
        category: "language-learning",
        labelEn: "Vocabulary",
        labelJa: "\u5358\u8A9E\u5B66\u7FD2",
        readingJa: "\u305F\u3093\u3054\u304C\u304F\u3057\u3085\u3046",
        aliases: ["\u8A9E\u5F59"]
    },
    {
        id: "grammar",
        category: "language-learning",
        labelEn: "Grammar",
        labelJa: "\u6587\u6CD5",
        readingJa: "\u3076\u3093\u307D\u3046",
        aliases: []
    },
    {
        id: "translation",
        category: "language-learning",
        labelEn: "Translation",
        labelJa: "\u7FFB\u8A33",
        readingJa: "\u307B\u3093\u3084\u304F",
        aliases: []
    },
    {
        id: "cultural-exchange",
        category: "language-learning",
        labelEn: "Cultural exchange",
        labelJa: "\u6587\u5316\u4EA4\u6D41",
        readingJa: "\u3076\u3093\u304B\u3053\u3046\u308A\u3085\u3046",
        aliases: []
    },
    {
        id: "casual-chat",
        category: "social",
        labelEn: "Chat",
        labelJa: "\u96D1\u8AC7",
        readingJa: "\u3056\u3064\u3060\u3093",
        aliases: [
            "chatting",
            "hangout",
            "\u3086\u308B\u96D1\u8AC7",
            "\u306A\u3093\u3067\u3082\u96D1\u8AC7",
            "Casual chat"
        ]
    },
    {
        id: "voice-chat",
        category: "social",
        labelEn: "Voice chat",
        labelJa: "\u901A\u8A71",
        readingJa: "\u3064\u3046\u308F",
        aliases: ["voice call", "\u30DC\u30A4\u30C1\u30E3", "\u901A\u8A71\u52DF\u96C6"]
    },
    {
        id: "making-friends",
        category: "social",
        labelEn: "Make friends",
        labelJa: "\u53CB\u9054\u52DF\u96C6",
        readingJa: "\u3068\u3082\u3060\u3061\u307C\u3057\u3085\u3046",
        aliases: ["\u30D5\u30EC\u30F3\u30C9\u52DF\u96C6", "\u304A\u53CB\u9054\u52DF\u96C6", "Making friends"]
    },
    {
        id: "co-working",
        category: "social",
        labelEn: "Co-working",
        labelJa: "\u4F5C\u696D\u901A\u8A71",
        readingJa: "\u3055\u304E\u3087\u3046\u3064\u3046\u308F",
        aliases: [
            "coworking",
            "\u4F5C\u696D\u901A\u8A71\u52DF\u96C6",
            "\u4F5C\u696DVC",
            "Co-working calls",
            "work calls"
        ]
    },
    {
        id: "karaoke",
        category: "social",
        labelEn: "Karaoke",
        labelJa: "\u30AB\u30E9\u30AA\u30B1",
        readingJa: "\u304B\u3089\u304A\u3051",
        aliases: []
    },
    {
        id: "gaming",
        category: "gaming",
        labelEn: "Gaming",
        labelJa: "\u30B2\u30FC\u30E0",
        readingJa: "\u3052\u30FC\u3080",
        aliases: ["video games", "\u30B2\u30FC\u30E0\u5168\u822C", "games"]
    },
    {
        id: "casual-gaming",
        category: "gaming",
        labelEn: "Casual gaming",
        labelJa: "\u30A8\u30F3\u30B8\u30E7\u30A4\u52E2",
        readingJa: "\u3048\u3093\u3058\u3087\u3044\u305C\u3044",
        aliases: ["\u30A8\u30F3\u30B8\u30E7\u30A4"]
    },
    {
        id: "fps",
        category: "gaming",
        labelEn: "FPS",
        labelJa: "FPS",
        readingJa: "\u3048\u3075\u3074\u30FC\u3048\u3059",
        aliases: []
    },
    {
        id: "rhythm-games",
        category: "gaming",
        labelEn: "Rhythm games",
        labelJa: "\u97F3\u30B2\u30FC",
        readingJa: "\u304A\u3068\u3052\u30FC",
        aliases: ["\u97F3\u697D\u30B2\u30FC\u30E0"]
    },
    {
        id: "board-games",
        category: "gaming",
        labelEn: "Board games",
        labelJa: "\u30DC\u30FC\u30C9\u30B2\u30FC\u30E0",
        readingJa: "\u307C\u30FC\u3069\u3052\u30FC\u3080",
        aliases: ["\u30DC\u30C9\u30B2"]
    },
    {
        id: "trpg",
        category: "gaming",
        labelEn: "Tabletop RPGs",
        labelJa: "TRPG",
        readingJa: "\u3066\u3043\u30FC\u3042\u30FC\u308B\u3074\u30FC\u3058\u30FC",
        aliases: []
    },
    {
        id: "murder-mystery",
        category: "gaming",
        labelEn: "Murder mystery games",
        labelJa: "\u30DE\u30C0\u30DF\u30B9",
        readingJa: "\u307E\u3060\u307F\u3059",
        aliases: ["\u30DE\u30FC\u30C0\u30FC\u30DF\u30B9\u30C6\u30EA\u30FC"]
    },
    {
        id: "chess",
        category: "gaming",
        labelEn: "Chess",
        labelJa: "\u30C1\u30A7\u30B9",
        readingJa: "\u3061\u3047\u3059",
        aliases: []
    },
    {
        id: "mahjong",
        category: "gaming",
        labelEn: "Mahjong",
        labelJa: "\u9EBB\u96C0",
        readingJa: "\u307E\u30FC\u3058\u3083\u3093",
        aliases: ["\u30DE\u30FC\u30B8\u30E3\u30F3"]
    },
    {
        id: "minecraft",
        category: "gaming",
        labelEn: "Minecraft",
        labelJa: "\u30DE\u30A4\u30AF\u30E9",
        readingJa: "\u307E\u3044\u304F\u3089",
        aliases: ["\u30DE\u30A4\u30F3\u30AF\u30E9\u30D5\u30C8"]
    },
    {
        id: "valorant",
        category: "gaming",
        labelEn: "VALORANT",
        labelJa: "VALORANT",
        readingJa: "\u3094\u3041\u308D\u3089\u3093\u3068",
        aliases: ["VALO", "\u30F4\u30A1\u30ED", "\u30F4\u30A1\u30ED\u30E9\u30F3\u30C8"]
    },
    {
        id: "apex-legends",
        category: "gaming",
        labelEn: "Apex Legends",
        labelJa: "\u30A8\u30DA",
        readingJa: "\u3048\u307A",
        aliases: ["Apex", "\u30A8\u30FC\u30DA\u30C3\u30AF\u30B9", "\u30A8\u30FC\u30DA\u30C3\u30AF\u30B9\u30EC\u30B8\u30A7\u30F3\u30BA"]
    },
    {
        id: "fortnite",
        category: "gaming",
        labelEn: "Fortnite",
        labelJa: "\u30D5\u30A9\u30C8\u30CA",
        readingJa: "\u3075\u3049\u3068\u306A",
        aliases: ["\u30D5\u30A9\u30FC\u30C8\u30CA\u30A4\u30C8"]
    },
    {
        id: "roblox",
        category: "gaming",
        labelEn: "Roblox",
        labelJa: "Roblox",
        readingJa: "\u308D\u3076\u308D\u3063\u304F\u3059",
        aliases: ["\u30ED\u30D6\u30ED\u30C3\u30AF\u30B9"]
    },
    {
        id: "genshin-impact",
        category: "gaming",
        labelEn: "Genshin Impact",
        labelJa: "\u539F\u795E",
        readingJa: "\u3052\u3093\u3057\u3093",
        aliases: ["Genshin"]
    },
    {
        id: "overwatch",
        category: "gaming",
        labelEn: "Overwatch",
        labelJa: "\u30AA\u30FC\u30D0\u30FC\u30A6\u30A9\u30C3\u30C1",
        readingJa: "\u304A\u30FC\u3070\u30FC\u3046\u3049\u3063\u3061",
        aliases: []
    },
    {
        id: "league-of-legends",
        category: "gaming",
        labelEn: "League of Legends",
        labelJa: "LoL",
        readingJa: "\u308D\u308B",
        aliases: ["\u30EA\u30FC\u30B0\u30FB\u30AA\u30D6\u30FB\u30EC\u30B8\u30A7\u30F3\u30C9", "\u30EA\u30FC\u30B0\u30AA\u30D6\u30EC\u30B8\u30A7\u30F3\u30C9", "\u30ED\u30EB"]
    },
    {
        id: "splatoon",
        category: "gaming",
        labelEn: "Splatoon",
        labelJa: "\u30B9\u30D7\u30E9",
        readingJa: "\u3059\u3077\u3089",
        aliases: ["\u30B9\u30D7\u30E9\u30C8\u30A5\u30FC\u30F3"]
    },
    {
        id: "monster-hunter",
        category: "gaming",
        labelEn: "Monster Hunter",
        labelJa: "\u30E2\u30F3\u30CF\u30F3",
        readingJa: "\u3082\u3093\u306F\u3093",
        aliases: ["\u30E2\u30F3\u30B9\u30BF\u30FC\u30CF\u30F3\u30BF\u30FC"]
    },
    {
        id: "dead-by-daylight",
        category: "gaming",
        labelEn: "Dead by Daylight",
        labelJa: "DBD",
        readingJa: "\u3067\u3043\u30FC\u3073\u30FC\u3067\u3043\u30FC",
        aliases: ["\u30C7\u30C9\u30D0", "\u30C7\u30C3\u30C9\u30D0\u30A4\u30C7\u30A4\u30E9\u30A4\u30C8"]
    },
    {
        id: "final-fantasy-xiv",
        category: "gaming",
        labelEn: "Final Fantasy XIV",
        labelJa: "FF14",
        readingJa: "\u3048\u3075\u3048\u3075\u3058\u3085\u3046\u3088\u3093",
        aliases: [
            "FFXIV",
            "\u30D5\u30A1\u30A4\u30CA\u30EB\u30D5\u30A1\u30F3\u30BF\u30B8\u30FCXIV",
            "\u30D5\u30A1\u30A4\u30CA\u30EB\u30D5\u30A1\u30F3\u30BF\u30B8\u30FC14"
        ]
    },
    {
        id: "animal-crossing",
        category: "gaming",
        labelEn: "Animal Crossing",
        labelJa: "\u3069\u3046\u3076\u3064\u306E\u68EE",
        readingJa: "\u3069\u3046\u3076\u3064\u306E\u3082\u308A",
        aliases: ["\u3069\u3046\u68EE"]
    },
    {
        id: "pokemon",
        category: "gaming",
        labelEn: "Pok\xE9mon",
        labelJa: "\u30DD\u30B1\u30E2\u30F3",
        readingJa: "\u307D\u3051\u3082\u3093",
        aliases: ["Pokemon", "\u30DD\u30B1\u30C3\u30C8\u30E2\u30F3\u30B9\u30BF\u30FC"]
    },
    {
        id: "vrchat",
        category: "gaming",
        labelEn: "VRChat",
        labelJa: "VRChat",
        readingJa: "\u3076\u3044\u3042\u30FC\u308B\u3061\u3083\u3063\u3068",
        aliases: ["\u30D6\u30A4\u30C1\u30E3"]
    },
    {
        id: "stardew-valley",
        category: "gaming",
        labelEn: "Stardew Valley",
        labelJa: "\u30B9\u30BF\u30FC\u30C7\u30E5\u30FC\u30D0\u30EC\u30FC",
        readingJa: "\u3059\u305F\u30FC\u3067\u3085\u30FC\u3070\u308C\u30FC",
        aliases: []
    },
    {
        id: "neverness-to-everness",
        category: "gaming",
        labelEn: "NTE",
        labelJa: "NTE",
        readingJa: "\u3048\u306C\u3066\u3043\u30FC\u3044\u30FC",
        aliases: ["\u30CD\u30D0\u30A8\u30D0", "Neverness to Everness"]
    },
    {
        id: "project-sekai",
        category: "gaming",
        labelEn: "Project SEKAI",
        labelJa: "\u30D7\u30ED\u30BB\u30AB",
        readingJa: "\u3077\u308D\u305B\u304B",
        aliases: ["\u30D7\u30ED\u30B8\u30A7\u30AF\u30C8\u30BB\u30AB\u30A4"]
    },
    {
        id: "honkai-star-rail",
        category: "gaming",
        labelEn: "HSR",
        labelJa: "\u5D29\u58CA",
        readingJa: "\u307B\u3046\u304B\u3044",
        aliases: [
            "Honkai: Star Rail",
            "Honkai Star Rail",
            "\u5D29\u58CA\uFF1A\u30B9\u30BF\u30FC\u30EC\u30A4\u30EB",
            "\u30B9\u30BF\u30EC",
            "\u5D29\u30B9\u30BF"
        ]
    },
    {
        id: "zenless-zone-zero",
        category: "gaming",
        labelEn: "ZZZ",
        labelJa: "\u30BC\u30F3\u30BC\u30ED",
        readingJa: "\u305C\u3093\u305C\u308D",
        aliases: ["Zenless Zone Zero", "\u30BC\u30F3\u30EC\u30B9\u30BE\u30FC\u30F3\u30BC\u30ED"]
    },
    {
        id: "wuthering-waves",
        category: "gaming",
        labelEn: "WuWa",
        labelJa: "\u9CF4\u6F6E",
        readingJa: "\u3081\u3044\u3061\u3087\u3046",
        aliases: ["Wuthering Waves"]
    },
    {
        id: "super-smash-bros",
        category: "gaming",
        labelEn: "Super Smash Bros.",
        labelJa: "\u30B9\u30DE\u30D6\u30E9",
        readingJa: "\u3059\u307E\u3076\u3089",
        aliases: ["Super Smash Bros", "\u5927\u4E71\u95D8\u30B9\u30DE\u30C3\u30B7\u30E5\u30D6\u30E9\u30B6\u30FC\u30BA"]
    },
    {
        id: "mario-kart",
        category: "gaming",
        labelEn: "Mario Kart",
        labelJa: "\u30DE\u30EA\u30AB",
        readingJa: "\u307E\u308A\u304B",
        aliases: ["\u30DE\u30EA\u30AA\u30AB\u30FC\u30C8"]
    },
    {
        id: "street-fighter",
        category: "gaming",
        labelEn: "Street Fighter",
        labelJa: "\u30B9\u30C8\u30EA\u30FC\u30C8\u30D5\u30A1\u30A4\u30BF\u30FC",
        readingJa: "\u3059\u3068\u308A\u30FC\u3068\u3075\u3041\u3044\u305F\u30FC",
        aliases: []
    },
    {
        id: "osu",
        category: "gaming",
        labelEn: "osu!",
        labelJa: "osu!",
        readingJa: "\u304A\u3059",
        aliases: []
    },
    {
        id: "anime",
        category: "media",
        labelEn: "Anime",
        labelJa: "\u30A2\u30CB\u30E1",
        readingJa: "\u3042\u306B\u3081",
        aliases: []
    },
    {
        id: "manga",
        category: "media",
        labelEn: "Manga",
        labelJa: "\u6F2B\u753B",
        readingJa: "\u307E\u3093\u304C",
        aliases: ["\u30DE\u30F3\u30AC"]
    },
    {
        id: "movies",
        category: "media",
        labelEn: "Movies",
        labelJa: "\u6620\u753B",
        readingJa: "\u3048\u3044\u304C",
        aliases: ["films"]
    },
    {
        id: "music",
        category: "media",
        labelEn: "Music",
        labelJa: "\u97F3\u697D",
        readingJa: "\u304A\u3093\u304C\u304F",
        aliases: []
    },
    {
        id: "j-pop",
        category: "media",
        labelEn: "J-pop",
        labelJa: "J-POP",
        readingJa: "\u3058\u3047\u3044\u307D\u3063\u3077",
        aliases: ["JPOP"]
    },
    {
        id: "k-pop",
        category: "media",
        labelEn: "K-pop",
        labelJa: "K-POP",
        readingJa: "\u3051\u30FC\u307D\u3063\u3077",
        aliases: ["KPOP"]
    },
    {
        id: "vocaloid",
        category: "media",
        labelEn: "Vocaloid",
        labelJa: "\u30DC\u30AB\u30ED",
        readingJa: "\u307C\u304B\u308D",
        aliases: ["\u30DC\u30FC\u30AB\u30ED\u30A4\u30C9"]
    },
    {
        id: "vtubers",
        category: "media",
        labelEn: "VTubers",
        labelJa: "VTuber",
        readingJa: "\u3076\u3044\u3061\u3085\u30FC\u3070\u30FC",
        aliases: ["\u30D0\u30FC\u30C1\u30E3\u30EBYouTuber"]
    },
    {
        id: "reading",
        category: "media",
        labelEn: "Reading",
        labelJa: "\u8AAD\u66F8",
        readingJa: "\u3069\u304F\u3057\u3087",
        aliases: ["books"]
    },
    {
        id: "dramas",
        category: "media",
        labelEn: "TV dramas",
        labelJa: "\u30C9\u30E9\u30DE",
        readingJa: "\u3069\u3089\u307E",
        aliases: ["\u30C6\u30EC\u30D3\u30C9\u30E9\u30DE"]
    },
    {
        id: "drawing",
        category: "creative",
        labelEn: "Drawing",
        labelJa: "\u30A4\u30E9\u30B9\u30C8",
        readingJa: "\u3044\u3089\u3059\u3068",
        aliases: ["illustration", "\u304A\u7D75\u63CF\u304D", "\u7D75\u63CF\u304D"]
    },
    {
        id: "photography",
        category: "creative",
        labelEn: "Photography",
        labelJa: "\u5199\u771F",
        readingJa: "\u3057\u3083\u3057\u3093",
        aliases: ["\u5199\u771F\u64AE\u5F71"]
    },
    {
        id: "music-production",
        category: "creative",
        labelEn: "Music production",
        labelJa: "\u97F3\u697D\u5236\u4F5C",
        readingJa: "\u304A\u3093\u304C\u304F\u305B\u3044\u3055\u304F",
        aliases: ["DTM"]
    },
    {
        id: "programming",
        category: "creative",
        labelEn: "Programming",
        labelJa: "\u30D7\u30ED\u30B0\u30E9\u30DF\u30F3\u30B0",
        readingJa: "\u3077\u308D\u3050\u3089\u307F\u3093\u3050",
        aliases: ["coding", "\u30B3\u30FC\u30C7\u30A3\u30F3\u30B0"]
    },
    {
        id: "game-development",
        category: "creative",
        labelEn: "Game development",
        labelJa: "\u30B2\u30FC\u30E0\u958B\u767A",
        readingJa: "\u3052\u30FC\u3080\u304B\u3044\u306F\u3064",
        aliases: ["game dev", "\u30B2\u30FC\u30E0\u5236\u4F5C"]
    },
    {
        id: "art",
        category: "creative",
        labelEn: "Art",
        labelJa: "\u30A2\u30FC\u30C8",
        readingJa: "\u3042\u30FC\u3068",
        aliases: []
    },
    {
        id: "creative-writing",
        category: "creative",
        labelEn: "Creative writing",
        labelJa: "\u5275\u4F5C",
        readingJa: "\u305D\u3046\u3055\u304F",
        aliases: ["\u5C0F\u8AAC\u57F7\u7B46", "\u5C0F\u8AAC\u3092\u66F8\u304F"]
    },
    {
        id: "guitar",
        category: "creative",
        labelEn: "Guitar",
        labelJa: "\u30AE\u30BF\u30FC",
        readingJa: "\u304E\u305F\u30FC",
        aliases: []
    },
    {
        id: "piano",
        category: "creative",
        labelEn: "Piano",
        labelJa: "\u30D4\u30A2\u30CE",
        readingJa: "\u3074\u3042\u306E",
        aliases: []
    },
    {
        id: "singing",
        category: "creative",
        labelEn: "Singing",
        labelJa: "\u6B4C",
        readingJa: "\u3046\u305F",
        aliases: ["\u6B4C\u3046\u3053\u3068"]
    },
    {
        id: "crafts",
        category: "creative",
        labelEn: "Crafts",
        labelJa: "\u624B\u82B8",
        readingJa: "\u3057\u3085\u3052\u3044",
        aliases: ["\u30CF\u30F3\u30C9\u30E1\u30A4\u30C9"]
    },
    {
        id: "cosplay",
        category: "creative",
        labelEn: "Cosplay",
        labelJa: "\u30B3\u30B9\u30D7\u30EC",
        readingJa: "\u3053\u3059\u3077\u308C",
        aliases: []
    },
    {
        id: "video-editing",
        category: "creative",
        labelEn: "Video editing",
        labelJa: "\u52D5\u753B\u7DE8\u96C6",
        readingJa: "\u3069\u3046\u304C\u3078\u3093\u3057\u3085\u3046",
        aliases: []
    },
    {
        id: "3d-modeling",
        category: "creative",
        labelEn: "3D modeling",
        labelJa: "3D\u30E2\u30C7\u30EA\u30F3\u30B0",
        readingJa: "\u3059\u308A\u30FC\u3067\u3043\u30FC\u3082\u3067\u308A\u3093\u3050",
        aliases: ["3D modelling"]
    },
    {
        id: "travel",
        category: "lifestyle",
        labelEn: "Travel",
        labelJa: "\u65C5\u884C",
        readingJa: "\u308A\u3087\u3053\u3046",
        aliases: ["travelling", "traveling"]
    },
    {
        id: "cooking",
        category: "lifestyle",
        labelEn: "Cooking",
        labelJa: "\u6599\u7406",
        readingJa: "\u308A\u3087\u3046\u308A",
        aliases: []
    },
    {
        id: "coffee",
        category: "lifestyle",
        labelEn: "Coffee",
        labelJa: "\u30B3\u30FC\u30D2\u30FC",
        readingJa: "\u3053\u30FC\u3072\u30FC",
        aliases: []
    },
    {
        id: "food",
        category: "lifestyle",
        labelEn: "Food",
        labelJa: "\u30B0\u30EB\u30E1",
        readingJa: "\u3050\u308B\u3081",
        aliases: []
    },
    {
        id: "animals",
        category: "lifestyle",
        labelEn: "Animals",
        labelJa: "\u52D5\u7269",
        readingJa: "\u3069\u3046\u3076\u3064",
        aliases: ["animal"]
    },
    {
        id: "cats",
        category: "lifestyle",
        labelEn: "Cats",
        labelJa: "\u732B",
        readingJa: "\u306D\u3053",
        aliases: ["cat", "\u306D\u3053", "\u30CD\u30B3"]
    },
    {
        id: "dogs",
        category: "lifestyle",
        labelEn: "Dogs",
        labelJa: "\u72AC",
        readingJa: "\u3044\u306C",
        aliases: ["dog", "\u3044\u306C", "\u30A4\u30CC"]
    },
    {
        id: "fitness",
        category: "lifestyle",
        labelEn: "Fitness",
        labelJa: "\u30D5\u30A3\u30C3\u30C8\u30CD\u30B9",
        readingJa: "\u3075\u3043\u3063\u3068\u306D\u3059",
        aliases: []
    },
    {
        id: "sports",
        category: "lifestyle",
        labelEn: "Sports",
        labelJa: "\u30B9\u30DD\u30FC\u30C4",
        readingJa: "\u3059\u307D\u30FC\u3064",
        aliases: []
    },
    {
        id: "fashion",
        category: "lifestyle",
        labelEn: "Fashion",
        labelJa: "\u30D5\u30A1\u30C3\u30B7\u30E7\u30F3",
        readingJa: "\u3075\u3041\u3063\u3057\u3087\u3093",
        aliases: []
    },
    {
        id: "baking",
        category: "lifestyle",
        labelEn: "Baking",
        labelJa: "\u304A\u83D3\u5B50\u4F5C\u308A",
        readingJa: "\u304A\u304B\u3057\u3065\u304F\u308A",
        aliases: []
    },
    {
        id: "history",
        category: "lifestyle",
        labelEn: "History",
        labelJa: "\u6B74\u53F2",
        readingJa: "\u308C\u304D\u3057",
        aliases: []
    },
    {
        id: "hiking",
        category: "lifestyle",
        labelEn: "Hiking",
        labelJa: "\u30CF\u30A4\u30AD\u30F3\u30B0",
        readingJa: "\u306F\u3044\u304D\u3093\u3050",
        aliases: []
    },
    {
        id: "fishing",
        category: "lifestyle",
        labelEn: "Fishing",
        labelJa: "\u91E3\u308A",
        readingJa: "\u3064\u308A",
        aliases: []
    },
    {
        id: "cars",
        category: "lifestyle",
        labelEn: "Cars",
        labelJa: "\u8ECA",
        readingJa: "\u304F\u308B\u307E",
        aliases: ["car", "\u81EA\u52D5\u8ECA"]
    },
    {
        id: "basketball",
        category: "lifestyle",
        labelEn: "Basketball",
        labelJa: "\u30D0\u30B9\u30B1\u30C3\u30C8\u30DC\u30FC\u30EB",
        readingJa: "\u3070\u3059\u3051\u3063\u3068\u307C\u30FC\u308B",
        aliases: ["\u30D0\u30B9\u30B1"]
    },
    {
        id: "soccer",
        category: "lifestyle",
        labelEn: "Soccer",
        labelJa: "\u30B5\u30C3\u30AB\u30FC",
        readingJa: "\u3055\u3063\u304B\u30FC",
        aliases: ["association football"]
    }
];
// src/lib/defaultTags.ts
var SEED_CATEGORIES = [
    {
        id: "language-learning",
        labelEn: "Language learning",
        labelJa: "\u8A9E\u5B66\u5B66\u7FD2"
    },
    { id: "social", labelEn: "Social", labelJa: "\u4EA4\u6D41" },
    { id: "gaming", labelEn: "Gaming", labelJa: "\u30B2\u30FC\u30E0" },
    { id: "media", labelEn: "Media", labelJa: "\u30A8\u30F3\u30BF\u30E1" },
    { id: "creative", labelEn: "Creative", labelJa: "\u30AF\u30EA\u30A8\u30A4\u30C6\u30A3\u30D6" },
    { id: "lifestyle", labelEn: "Lifestyle", labelJa: "\u30E9\u30A4\u30D5\u30B9\u30BF\u30A4\u30EB" }
];
var fold = (text) => text.normalize("NFKC").toLowerCase().trim();
var spellingsOf = (tag) => [
    tag.id,
    tag.labelEn,
    tag.labelJa,
    ...tag.aliases
];
var spellingIds = (tags) => new Map(tags.flatMap((tag) => spellingsOf(tag).map((spelling) => [fold(spelling), tag.id])));
var build = ({ categories, tags }) => ({
    categories,
    tags,
    byId: new Map(tags.map((tag) => [tag.id, tag])),
    categoriesById: new Map(categories.map((category) => [category.id, category])),
    idsBySpelling: spellingIds(tags),
    foldedSpellings: tags.map((tag) => [tag, spellingsOf(tag).map(fold)])
});
var registry = build({
    categories: SEED_CATEGORIES,
    tags: defaultTags_default
});
var resolveTag = (input) => registry.idsBySpelling.get(fold(input)) ?? input.trim();
var normalizeTags = (tags) => {
    const seen = /* @__PURE__ */ new Set();
    return tags.map(resolveTag).filter((tag) => {
        const key = tag.toLowerCase();
        if (seen.has(key))
            return false;
        seen.add(key);
        return true;
    });
};
var tagLabel = (tag, locale) => {
    const found = registry.byId.get(tag);
    if (!found)
        return tag;
    return locale === "ja" ? found.labelJa : found.labelEn;
};
// src/locales/en.json
var en_default = {
    LoadTrace: {
        history: "Navigation history ({count})",
        resources: "Network requests ({count})",
        theme: "Card theme lookup",
        serverPage: "Server-side page rendering",
        routing: "Client-side navigation",
        page: "Page content",
        firstPaint: "First Contentful Paint (FCP)",
        notReported: "No timing data",
        cancelled: "cancelled",
        triggerQuery: "Search results or query changed",
        triggerRefresh: "Refresh requested",
        attempts: "Request history ({count})",
        title: "Page load trace",
        seconds: "{seconds} s",
        running: "Measuring load time",
        complete: "Measurement complete",
        direct: "Ban check (direct DB connection)",
        https: "Ban check (HTTPS)",
        document: "HTML document",
        controls: "Controls ready",
        viewer: "Your account and settings",
        discovery: "Discovery results",
        grid: "Grid loading and card rendering",
        pending: "pending",
        loading: "loading",
        done: "loaded",
        failed: "failed",
        notStarted: "Not started",
        redirect: "Redirects",
        connection: "DNS lookup and connection",
        firstByte: "Time to First Byte (TTFB)",
        download: "HTML download",
        gate: "Request access checks",
        ban: "Ban check",
        banConnect: "Ban check: DB connection",
        banQuery: "Ban check: DB query",
        banClose: "Ban check: DB connection close",
        handler: "API handler",
        account: "Account check",
        profile: "Viewer profile lookup",
        settings: "Settings lookup",
        staff: "Staff role check",
        staffCount: "Pending case count",
        query: "Discovery search (DB connection and SQL)",
        moderation: "Moderation details",
        unattributed: "Time outside measured server spans",
        limits: "Reloading clears navigation history. Timings can overlap. Server-side rendering includes app and database wait times. Images and background work are excluded.",
        copy: "Copy trace",
        copied: "Trace copied",
        copyFailed: "Couldn\u2019t copy trace"
    },
    Deployment: {
        title: "Update available",
        description: "Reload to get the latest version of Polycord.",
        reload: "Reload"
    },
    Draft: {
        signInAgain: "Your session expired. Log in again to continue editing.",
        savedLocally: "Your draft is temporarily saved in this tab for this account.",
        restored: "Your unsaved draft has been restored. Review it, then Save or Discard.",
        unavailable: "Couldn\u2019t save a draft in this tab. Save or copy your edits before leaving.",
        leaveWarning: "Leave without saving your changes?"
    },
    disspeak: "Polycord",
    loginWithDiscord: "Log in with Discord",
    button: "Button",
    discordButton: "Discord button",
    Combobox: {
        loading: "Loading...",
        noResults: "No results found."
    },
    SearchField: {
        clear: "Clear search"
    },
    Dropdown: {
        noResults: "No results found",
        noOptions: "No options"
    },
    Toast: {
        now: "now",
        close: "Dismiss notification"
    },
    Inbox: {
        title: "Inbox",
        unread: "Unread",
        premiumUpsellDescription: "Supporter shows names when the person was logged in.",
        loading: "Loading notifications...",
        loadError: "Couldn\u2019t load notifications. Try again.",
        writeError: "Couldn't confirm your change. Refresh the inbox and try again.",
        retry: "Retry",
        viewProfile: "Profile",
        profileUnavailableTitle: "Profile unavailable",
        profileUnavailable: "This profile is no longer available to you.",
        previousPage: "Previous page",
        nextPage: "Next page",
        notifications: "Notifications",
        noNotifications: "No notifications yet",
        noNotificationsDescription: "You'll see new notifications here when something happens!",
        markAsRead: "Mark as read",
        markAsUnread: "Mark as unread",
        delete: "Delete",
        markAllRead: "Mark all as read",
        clearAll: "Clear all",
        page: "Page {current} of {total}",
        anonymousCopyAlert: "Someone copied your username",
        anonymousUserCopied: "A guest copied your username",
        userCopied: "{user} copied your username",
        userViewed: "{user} viewed your profile",
        guestViewed: "A guest viewed your profile",
        anonymousUserViewed: "Someone viewed your profile",
        anonymousShareAlert: "Someone shared your profile",
        userShared: "{user} shared your profile",
        guestShared: "A guest shared your profile",
        anonymousUserShared: "Someone shared your profile",
        noteFromModeration: "Note from moderation",
        readWarning: "View warning",
        seeWhoWithPremium: "See who it was with Supporter",
        openInbox: "Open inbox",
        justNow: "Just now",
        minutesAgo: "{count, plural, =1 {# minute ago} other {# minutes ago}}",
        hoursAgo: "{count, plural, =1 {# hour ago} other {# hours ago}}",
        daysAgo: "{count, plural, =1 {# day ago} other {# days ago}}",
        newNotification: "New notification",
        simulateTitle: "Simulate a new notification in real time.",
        simulateButton: "Simulate notification",
        simulateInfo: "Click multiple times to see stacked toasts.",
        simulateAnonButton: "Anonymous notification",
        simulateUserButton: "User notification"
    },
    Admin: {
        title: "Moderation",
        subtitle: "Review reports and take action.",
        staffPill: "Staff",
        adminButton: "Admin",
        adminButtonLabel: "{count, plural, =0 {Admin} one {Admin, # pending case} other {Admin, # pending cases}}",
        tabReports: "Reports",
        tabUsers: "Users",
        tabLog: "Activity log",
        tabSuspicious: "Suspicious activity",
        tabDummy: "Dummy data",
        tabSponsors: "Sponsors",
        tabTags: "Tags",
        tagsTitle: "Default tags",
        tagsIntro: "Organize the tags people add. Export them, have an LLM group them into categories and mark related spellings, paste the result back, check it, then save it as default tags and aliases.",
        tagsExport: "Export tags",
        tagsExported: "{count, plural, one {# tag exported} other {# tags exported}}",
        tagsExportHint: "Copy this into an LLM along with the result format. Tags created after the export are never touched by the result.",
        tagsCopy: "Copy",
        tagsCopied: "Copied",
        tagsPaste: "Organized result",
        tagsPastePlaceholder: "Paste the JSON result here",
        tagsCheck: "Check result",
        tagsSave: "Save",
        tagsSaved: "Saved. The new default tags and aliases are live.",
        tagsValid: "The result is valid: {defaults, plural, one {# new default tag} other {# new default tags}}, {aliases, plural, one {# alias} other {# aliases}}, {merges, plural, one {# merge} other {# merges}}.",
        tagsInvalidJson: "The pasted text is not valid JSON.",
        tagsErrors: "{count, plural, one {# problem} other {# problems}} found",
        tagErrorFormat: "The result is not in the expected format: {message}",
        tagErrorSnapshot: "This export no longer exists. Export the tags again.",
        tagErrorMissing: "Missing from the result: {tag}",
        tagErrorUnknown: "Not in the export, or changed: {tag}",
        tagErrorDuplicate: "Listed more than once: {tag}",
        tagErrorSpelling: "Already belongs to another default tag: {tag}",
        tagErrorMergeTarget: "The merge target must be listed in its own group: {tag}",
        tagErrorCategory: "Unknown category: {id}",
        tagErrorCategoryExists: "This category already exists: {id}",
        tagErrorDefaultExists: "A default tag with this id already exists: {id}",
        tagErrorDefaultMissing: "No default tag has this id: {id}",
        sponsorsTitle: "Sponsors",
        sponsorsIntro: "Sponsored spots on Discovery. Supporters never see them, and views and clicks are counted only as totals.",
        sponsorCardsHeading: "Sponsored cards, up to {count} at once",
        sponsorBannerHeading: "Banner, {count} at a time",
        sponsorNone: "No bookings yet.",
        sponsorStatusLive: "Live",
        sponsorStatusScheduled: "Scheduled",
        sponsorStatusPaused: "Paused",
        sponsorStatusEnded: "Ended",
        sponsorDates: "{start} to {end}",
        sponsorStats: "{views, plural, one {# view} other {# views}}, {clicks, plural, one {# click} other {# clicks}}",
        sponsorPause: "Pause",
        sponsorResume: "Resume",
        sponsorRemove: "Remove",
        sponsorRemoveConfirm: "Remove for good",
        sponsorAddTitle: "Add a sponsor",
        sponsorTierCard: "Card",
        sponsorTierBanner: "Banner",
        sponsorName: "Sponsor name",
        sponsorUrl: "Link",
        sponsorAlt: "Alt text",
        sponsorAltLanguage: "Alt text language",
        sponsorAltTranslation: "Alt text in {language} (optional)",
        sponsorStart: "First day",
        sponsorEnd: "Last day",
        sponsorCardImage: "Card image",
        sponsorWideImage: "Banner image (768px and up)",
        sponsorPhoneImage: "Banner image (phones)",
        sponsorImageHint: "{width} \xD7 {height} PNG, JPG or WebP, 1 MB at most",
        sponsorInvalid: "Check the fields and use each image at its exact size and type.",
        sponsorBooked: "That tier is fully booked on some of those days.",
        sponsorAdd: "Add sponsor",
        seedTitle: "Dummy data",
        seedIntro: "Generates test profiles for Discovery, filters, matching and boosts. The target count includes dummy profiles only. Real accounts are never changed.",
        seedDatabase: "Affected database: {label}",
        seedShared: "Local and staging share this database. Changes from either one affect the same data.",
        seedReal: "Real accounts",
        seedDummies: "Dummy profiles",
        seedTarget: "Target dummy profiles",
        seedCap: "Maximum {cap}",
        seedApply: "Apply",
        seedRemoveAll: "Remove all",
        seedAdding: "Adding dummy profiles ({done} of {total})",
        seedRemoving: "Removing dummy profiles ({done} of {total})",
        pending: "Pending",
        resolved: "Resolved",
        reason_spam: "Spam",
        reason_harassment: "Harassment",
        reason_inappropriate: "Inappropriate",
        reason_impersonation: "Impersonation",
        reason_disruptive_profile: "Disruptive profile content",
        reason_offtopic: "Dating or off-topic use",
        reason_other: "Other",
        status_reviewed: "Reviewed",
        status_dismissed: "Dismissed",
        action_dismiss: "Dismissed report",
        action_warn: "Warned user",
        action_hide_profile: "Hid profile",
        action_unhide_profile: "Unhid profile",
        action_suspend: "Suspended user",
        action_unsuspend: "Lifted suspension",
        action_ban: "Banned user",
        action_unban: "Unbanned user",
        action_bump_profile: "Bumped profile",
        action_delete_profile_content: "Deleted profile content",
        deletedProfileFields: "Deleted {fields} from profile",
        suspendedFor: "Suspended user for {count, plural, one {# day} other {# days}}",
        chipBanned: "Banned",
        chipSuspended: "Suspended",
        chipSuspendedUntil: "Suspended until {date}",
        chipHidden: "Hidden",
        chipProfileHidden: "Profile hidden",
        chipStaff: "Staff",
        chipOwner: "Owner",
        chipPendingReports: "{count, plural, one {# pending report} other {# pending reports}}",
        actionsLabel: "Moderation actions",
        pendingReports: "{count, plural, one {# pending report} other {# pending reports}}",
        reportCount: "{count, plural, one {# report} other {# reports}}",
        keysMove: "Move",
        keysDismiss: "Dismiss",
        keysWarn: "Warn",
        keysHide: "Hide",
        keysSuspend: "Suspend",
        detailPendingTitle: "Nothing to review",
        detailPendingBody: "Every report has been handled. Search Users to act on an account directly.",
        detailResolvedTitle: "No case selected",
        detailResolvedBody: "Pick a case from the list to see its reports and history.",
        copyDiscordId: "Copy Discord ID",
        fullRecord: "Full record",
        sectionReports: "Reports",
        sectionReportsAgainst: "Reports against this user",
        sectionProfile: "Profile",
        sectionHistory: "Moderation history",
        otherReports: "{count, plural, one {# other report} other {# other reports}} on this account",
        noDetails: "No details provided.",
        reportedBy: "Reported by",
        reporterConfidential: "Reporter identity is confidential. Don't share it with the reported user.",
        noBio: "No bio.",
        noProfile: "No profile yet.",
        factVisibility: "Visibility",
        visibilityPublic: "Public",
        visibilityUnlisted: "Unlisted",
        hiddenByStaff: "hidden by staff",
        factPrimary: "Native language",
        factSpeaks: "Speaks",
        factLearning: "Learning",
        noneListed: "None listed",
        factJoined: "Joined",
        historyEmpty: "No history for this account.",
        byStaff: "by {name}",
        unknownUser: "Unknown user",
        noReports: "No one has reported this account.",
        dismiss: "Dismiss",
        dismissCount: "Dismiss {count}",
        dismissReport: "Dismiss report",
        dismissReports: "Dismiss {count} reports",
        dismissTitle: "Dismiss {count, plural, one {report} other {# reports}}?",
        dismissBody: "{count, plural, one {This report about @{username} will be marked dismissed.} other {These # reports about @{username} will be marked dismissed.}} No moderation action will be taken against this account.",
        hideTitle: "Hide {name}'s profile?",
        hideBody: "@{username}'s profile will be hidden from Discovery and public profile pages until staff unhide it.",
        unhideTitle: "Unhide {name}'s profile?",
        unhideBody: "Removes the moderation hide from @{username}'s profile. Their privacy settings and any active suspension or ban still apply.",
        unsuspendTitle: "Lift {name}'s suspension?",
        unsuspendBody: "@{username} is suspended until {date} at {time}. Lifting it lets them log in again right away.",
        unbanTitle: "Unban {name}?",
        unbanBody: "@{username} was banned on {date}. Unbanning lets them log in again right away.",
        bumpTitle: "Bump {name}'s profile?",
        bumpBody: "@{username}'s profile moves to the top of Discovery as if they had bumped it. Their cooldown is not reset.",
        deleteContentTitle: "Delete content from {name}'s profile?",
        deleteContentBody: "Choose what to remove from @{username}'s profile. They leave Discovery until they remake or republish it. This cannot be undone.",
        warn: "Warn",
        hideProfile: "Hide profile",
        unhideProfile: "Unhide profile",
        bumpProfile: "Bump profile",
        deleteContent: "Delete content",
        field_bio: "Description",
        field_primaryLanguage: "Native language",
        field_targetLanguages: "Target languages",
        field_country: "Country",
        field_timezone: "Timezone",
        field_availability: "Free time",
        field_banner: "Banner colour",
        field_accent: "Accent colour",
        field_discordCard: "Discord card layout",
        field_tags: "Tags",
        field_voice: "Voice recording",
        field_profile: "Entire profile",
        suspend: "Suspend",
        liftSuspension: "Lift suspension",
        ban: "Ban",
        unban: "Unban",
        working: "Working...",
        notePlaceholder: "Note for the activity log (optional)",
        actionFailed: "Action failed. Please try again.",
        retry: "Retry",
        protectedSelf: "<b>This is your account.</b> You can't take moderation action on yourself.",
        protectedOwner: "<b>Owner account.</b> Owners can't be moderated.",
        protectedStaff: "<b>Moderator account.</b> Only owners can take action on moderators.",
        suspendTitle: "Suspend {name}",
        suspendBody: "@{username} can't log in or appear in Discovery until the suspension ends.",
        duration: "Duration",
        days: "{count, plural, one {# day} other {# days}}",
        custom: "Custom",
        daysUnit: "days",
        endsAt: "Ends <b>{date}</b> at {time}",
        daysInvalid: "Please enter a whole number of days from 1 to 90.",
        note: "Note",
        cancel: "Cancel",
        suspendConfirm: "Suspend for {count, plural, one {# day} other {# days}}",
        suspendConfirmInvalid: "Suspend",
        suspendConfirmShort: "Suspend for {count, plural, one {# day} other {# days}}",
        fewerDays: "Fewer days",
        moreDays: "More days",
        banTitle: "Ban {name}?",
        banBody: "<b>@{username}</b> will be logged out and blocked from logging in again. Their profile won't appear in Discovery. Only an owner can unban.",
        banConfirm: "Ban {name}",
        toast_dismiss: "{count, plural, one {Report dismissed} other {# reports dismissed}}",
        toast_warn: "Warning sent to {name}",
        toast_hide_profile: "{name}'s profile is hidden",
        toast_unhide_profile: "{name}'s profile is visible again",
        toast_suspend: "{name} suspended for {count, plural, one {# day} other {# days}}",
        toast_unsuspend: "Suspension lifted for {name}",
        toast_ban: "{name} banned",
        toast_unban: "{name} unbanned",
        toast_bump_profile: "{name}'s profile bumped",
        toast_delete_profile_content: "Deleted content from {name}'s profile",
        toastMovedResolved: "Moved to Resolved.",
        toastReviewed: "{count, plural, one {Marked # report as reviewed.} other {Marked # reports as reviewed.}}",
        toastLogged: "Added to the activity log.",
        searchPlaceholder: "Username, display name or Discord ID",
        searchPlaceholderShort: "Username, name or Discord ID",
        searchLabel: "Search users",
        recentlyActioned: "Recently actioned users",
        resultsCount: "{count, plural, one {# result} other {# results}}",
        noUsersTitle: "No users found",
        noUsersBody: "Nothing matches \u201C{query}\u201D. To search by Discord ID, paste the full ID.",
        lookupTitle: "Look up an account",
        lookupBody: "Search by Discord username, display name or Discord ID. You can act on any account, reported or not.",
        searchFailed: "Search failed. Please try again.",
        allActions: "All actions",
        allStaff: "All staff",
        clear: "Clear",
        clearFilters: "Clear filters",
        actionsCount: "{count, plural, one {# action} other {# actions}}",
        colAction: "Action",
        colTarget: "Target",
        colStaff: "Staff",
        colTime: "Time",
        colNote: "Note",
        noMatchTitle: "No matches",
        noMatchBody: "Try changing the filters.",
        actionType: "Action type",
        staffMember: "Staff member",
        today: "Today",
        yesterday: "Yesterday",
        colEvent: "Event",
        colUser: "User",
        colIp: "IP address",
        viewUser: "View user",
        event_report: "Report limit exceeded",
        event_bump: "Bump limit exceeded",
        event_copy: "Username copy limit exceeded",
        event_authFailure: "Repeated failed logins",
        eventReason: "Rate limit exceeded",
        flaggedEvents: "{count} flagged events",
        eventsLoading: "Loading events...",
        eventsFailed: "Couldn't load these events.",
        moreEvents: "Show more events",
        suspiciousEmptyTitle: "No suspicious activity",
        suspiciousEmptyBody: "Attempts that exceed a rate limit appear here.",
        previousDay: "Previous day",
        nextDay: "Next day",
        selectDate: "Select a date",
        pagination: "Pagination",
        previousPage: "Previous",
        nextPage: "Next",
        pageNumber: "Page {page}",
        loadingActivity: "Loading...",
        logEmptyTitle: "No activity on this day",
        logEmptyBody: "Select another date.",
        allReasons: "All reasons",
        reportReason: "Report reason",
        noReportsMatchTitle: "No matching reports",
        noReportsMatchBody: "Try changing the filters.",
        pendingDayEmptyTitle: "No pending reports",
        pendingDayEmptyBody: "Select another date.",
        resolvedDayEmptyTitle: "No resolved reports",
        resolvedDayEmptyBody: "Select another date.",
        actionedEmptyTitle: "No users received moderation actions",
        actionedEmptyBody: "Select another date.",
        casesNeedReview: "{count, plural, one {# case needs review} other {# cases need review}}",
        nothingWaiting: "No cases need review",
        pendingCount: "Pending \xB7 {count}",
        swipeHint: "Swipe left on a row and tap Dismiss",
        dismissSwipe: "Dismiss reports about {name}",
        back: "Back",
        casePage: "Report details",
        resolvedCasePage: "Resolved reports",
        userPage: "User",
        discordId: "Discord ID",
        takeAction: "Take action",
        moderateUser: "User actions",
        moderatePanelLabel: "Moderate {name}",
        closePanel: "Close panel",
        warnTitle: "Warn {name}",
        warnBody: "Pick a preset or write your own.",
        warnCustom: "Custom message",
        warnPresetSpam: "Spam or scam",
        warnPresetHarassment: "Harassment",
        warnPresetHate: "Hate speech or threats",
        warnPresetInappropriate: "Inappropriate content",
        warnPresetImpersonation: "Impersonation",
        warnPresetPrivacy: "Privacy violation",
        warnPresetOfftopic: "Dating or off-topic use",
        warnPresetOther: "Other",
        warnPresetReportAbuse: "Report abuse",
        warnPresetBumpAbuse: "Bump abuse",
        warnPresetScraping: "Username scraping",
        warnPlaceholder: "Write a warning message",
        warnEmpty: "The preview will appear here.",
        warnEdit: "Edit warning message",
        warnSend: "Send warning",
        dockLabel: "Moderation",
        action_grant: "Granted moderator access",
        action_revoke: "Revoked moderator access",
        chipModerator: "Moderator",
        manageStaff: "Manage staff",
        manageIpBlocks: "IP blocks",
        ipBlocksHint: "Block access by IP address.",
        banReference: "Ban reference",
        banReferenceHint: "Find the ban behind an appeal",
        banReferenceLabel: "Reference from the banned screen",
        banReferencePlaceholder: "PC-XXXX-XXXX",
        banReferenceLookup: "Look up",
        banReferenceNotFound: "No ban matches this reference.",
        banReferenceIp: "IP block",
        banReferenceAccount: "Account ban",
        banReferenceLifted: "Lifted {date}",
        banReferenceDiscordId: "Discord ID {id}, no Polycord account",
        banReferenceNoAccount: "No account is linked to this block.",
        ipBlocksTitle: "Blocked IP addresses",
        noIpBlocks: "No IP addresses are blocked.",
        unblockIp: "Unblock {ip}",
        blockIpTitle: "Block IP addresses",
        ipAccountPlaceholder: "Pick an account to see its IP addresses",
        observedIps: "IP addresses recorded at login in the past 30 days",
        noObservedIps: "No IP addresses were recorded for this account.",
        ipManualPlaceholder: "Or enter IP addresses",
        ipReasonPlaceholder: "Reason (optional)",
        blockIps: "{count, plural, =0 {Block} one {Block # IP address} other {Block # IP addresses}}",
        staffTitle: "Staff",
        staffCount: "{count, plural, one {# staff member} other {# staff members}}",
        addModerator: "Add moderator",
        addModeratorPlaceholder: "Username, name or Discord ID",
        noStaffMatches: "No matching accounts.",
        searchingAccounts: "Searching accounts...",
        accountSearchFailed: "Account search failed.",
        showMoreAccounts: "Show more accounts",
        removeModerator: "Remove {name} as moderator",
        reauthRequired: "Your last login was more than 12 hours ago. Log in again.",
        signInAgain: "Log in again",
        action_premium_grant: "Granted Supporter",
        action_premium_purchase: "Added Discord purchase",
        action_premium_revoke: "Revoked Supporter grant",
        action_ip_block: "Blocked an IP address",
        action_ip_unblock: "Unblocked an IP address",
        premiumGrantedUntil: "Granted Supporter until {date}",
        premiumGrantedFor: "Granted Supporter for {amount} {unit, select, weeks {{amount, plural, one {week} other {weeks}}} months {{amount, plural, one {month} other {months}}} other {{amount, plural, one {year} other {years}}}}",
        premiumPurchaseUntil: "Added Discord purchase, Supporter until {date}",
        premiumRevokedFrom: "Revoked Supporter grant set to expire on {date}",
        sectionPremium: "Supporter",
        premiumGrantActive: "Granted until <b>{date}</b> at {time}",
        premiumNoGrant: "No active grant.",
        premiumDiscord: "Supporter via Discord server.",
        premiumDiscordUntil: "Supporter via Discord server, paid until {date}.",
        premiumDiscordApp: "Supporter via Discord app.",
        premiumDiscordAppUntil: "Supporter via Discord app, ends {date}.",
        premiumConfigured: "Supporter access from the configured account list.",
        premiumStaysActive: "Supporter benefits stay active if you revoke this grant.",
        premiumDuration: "Grant for",
        premiumAmount: "Duration",
        decrease: "Decrease",
        increase: "Increase",
        unit_weeks: "Weeks",
        unit_months: "Months",
        unit_years: "Years",
        premiumAmountInvalid: "Enter a whole number from 1 to {max}.",
        premiumExtendBy: "Extend by",
        grantPremium: "Grant Supporter",
        replacePremium: "Extend grant",
        revokePremium: "Revoke",
        revokeSupporter: "Revoke grant",
        grantBody: "Grant @{username} Supporter. The grant expires automatically.",
        extendBody: "Extend @{username}\u2019s grant by the selected duration.",
        chipSupporter: "Supporter",
        factSupporter: "Supporter",
        factSupporterUntil: "Until {date}",
        factSupporterDiscord: "Via Discord",
        factSupporterNone: "None",
        calendarUnit_log: "{count, plural, one {# action} other {# actions}}",
        calendarUnit_suspicious: "{count, plural, one {# flagged event} other {# flagged events}}",
        calendarUnit_reports: "{count, plural, one {# report} other {# reports}}",
        calendarUnit_actioned: "{count, plural, one {# account} other {# accounts}}",
        calendarMonth_log: "actions this month",
        calendarMonth_suspicious: "Monthly flagged events",
        calendarMonth_reports: "Monthly reports",
        calendarMonth_actioned: "Sum of daily moderated user counts",
        calendarLegend: "A full ring means {count} or more in one day."
    },
    UserMenu: {
        accountMenu: "Account menu",
        profile: "Profile",
        saved: "Saved",
        bumpProfile: "Bump",
        bumpProfileCooldown: "Next bump in {time}",
        settings: "Settings",
        logout: "Log out"
    },
    LanguageSwitcher: {
        changeLanguage: "Change language",
        saveError: "Couldn\u2019t save your display language. Try again."
    },
    Profile: {
        nativeLabel: "Native language",
        addShort: "Add",
        aboutYouTitle: "About you",
        voiceRecord: "Record",
        timePlaceTitle: "Time and location",
        freeTimeHidden: "Hidden",
        showLocalTime: "Show my local time",
        localTimeShown: 'Partners see "Currently {time}"',
        localTimeHidden: "Your local time won\u2019t be shown.",
        visibilityTitle: "Visibility",
        showInDiscover: "Show in Discovery",
        showInDiscoverOn: "Your profile appears in Discovery.",
        showInDiscoverOff: "Your card can only be viewed via its share link.",
        guestsCanCopy: "Allow guests to copy your username",
        guestsCanCopyDescription: "Let users who aren't logged in copy your Discord username.",
        cardColorCustom: "Custom",
        yourCard: "Your card",
        modeEdit: "Edit",
        modePreview: "Preview",
        previewHint: "This is how partners see you in Discovery.",
        nameAndAvatar: "Name & avatar",
        nameSyncedHint: "Synced from Discord",
        nameSheetDescription: "Your name and avatar come from Discord. Update the connection to pull in changes.",
        updateConnection: "Update connection",
        languagesTitle: "Languages",
        chooseLanguage: "Choose a language",
        locationTitle: "Location",
        clearCountry: "Clear",
        clearTimezone: "Clear",
        addTags: "Add tags",
        addCountry: "Set your country or region",
        addTimezone: "Add your timezone",
        bioCounter: "{count}/{max} \xB7 {lines}/{maxLines} lines",
        back: "Back",
        done: "Done",
        save: "Save",
        unsavedShort: "Unsaved changes",
        savedProfiles: "Saved profiles",
        bumpSuccess: "Your profile moved up in Discovery.",
        bumpCooldown: "You bumped recently. Try again once the cooldown ends.",
        bumpError: "Your profile could not be bumped. Please try again.",
        bumpProfileCooldown: "Next bump in {time}",
        editProfile: "Edit profile",
        createTitle: "Create your language profile",
        defaultDisplayName: "Your profile",
        saveProfile: "Save",
        publish: "Publish",
        publishButton: "Publish profile",
        saving: "Saving...",
        publishing: "Publishing...",
        discard: "Discard",
        unsavedChanges: "You have unsaved changes",
        identity: "Identity",
        languageProfile: "Language profile",
        languageProfileDescription: "Describe what you speak, what you are learning, and where you are.",
        primaryLanguageLabel: "Native language",
        targetLanguageLabel: "Target language",
        languageSelectPlaceholder: "Search for a language",
        primaryLanguageRequired: "Please select your native language.",
        primaryLanguageInvalid: "Choose a native language from the list.",
        targetLanguageRequired: "Please select your target language.",
        targetLanguageInvalid: "Please select a valid target language.",
        targetLanguagesLabel: "Target languages",
        addLanguage: "Add a language",
        removeLanguage: "Remove language",
        levelPlaceholder: "Level",
        levelSelectLabel: "Proficiency level",
        languageCounterHint: "{count}/{cap} languages",
        languageCapUpsell: "You can add up to <strong>{freeCap} languages</strong> you\u2019re learning. Become a <premiumLink>Supporter</premiumLink> to raise the limit to <strong>{premiumCap}</strong>.",
        duplicateLanguage: "You have already added this language",
        maxLanguages: "You have reached the maximum number of target languages.",
        proficiencyLevelLabel: "Proficiency level",
        proficiencyLevelPlaceholder: "Select your proficiency level",
        proficiencyLevelRequired: "Please select your proficiency level.",
        proficiencyOptionBeginner: "Beginner",
        proficiencyOptionIntermediate: "Intermediate",
        proficiencyOptionAdvanced: "Advanced",
        proficiencyOptionNativeLevel: "Native-level",
        countryLabel: "Country",
        countryPlaceholder: "Search for a country or region",
        countryInvalid: "Choose a country or region from the list",
        timezoneLabel: "Timezone",
        timezonePlaceholder: "Search by city or time zone",
        aboutMe: "About me",
        aboutMeDescription: "Keep this specific enough that someone knows why to message you.",
        freeTimeLabel: "Free time",
        freeTimeRequiresTimezone: "Add a timezone to set your free time.",
        availabilityDayAny: "Any day",
        availabilityDayWeekdays: "Weekdays",
        availabilityDayWeekends: "Weekends",
        availabilityFromLabel: "From",
        availabilityToLabel: "To",
        availabilityTimeSeparator: "to",
        availabilityAnyTime: "Any time",
        availabilityHint: "Availability is shown in the time zone set on the profile. Visitors in a different time zone also see it in their local time.",
        bioLabel: "Bio",
        bioPlaceholder: "Tell us a bit about yourself.",
        bioRequired: "Please enter a short bio.",
        bioTooShort: "Please enter at least 10 characters for your bio.",
        bioTooLong: "Please keep your bio within 500 characters.",
        bioTooManyLines: "Please keep your bio to 9 lines or fewer.",
        tagsLabel: "Tags",
        tagsPlaceholder: "Type a tag and press Enter",
        tagSuggestionsLabel: "Tag suggestions",
        tagSuggestionsPopular: "Popular tags",
        tagSuggestionsLoading: "Loading tags...",
        tagSuggestionsError: "Couldn't load tag suggestions.",
        tagSuggestionsNoMatch: "No existing tags match.",
        tagSuggestionsEmpty: "No tags to suggest yet.",
        tagCreate: 'Create tag "{tag}"',
        addTag: "Add tag",
        tagTooShort: "Tags must be at least 2 characters.",
        tagTooLong: "Tags must be 20 characters or fewer.",
        duplicateTag: "This tag has already been added",
        maxTags: "You can add up to {cap} tags on your current plan.",
        discordCardPremium: "This layout is available with Supporter",
        tagCounterHint: "{count}/{cap} tags",
        tagCapUpsell: "You can add up to <strong>{freeCap} tags</strong>. Become a Supporter to raise the limit to <strong>{premiumCap}</strong>.",
        voiceIntroTitle: "Voice intro",
        voiceIntroPremiumTag: "Supporter",
        voiceIntroEmptyDescription: "Record a short voice intro up to {seconds} seconds long.",
        voiceIntroRecordingDescription: "Recording... tap stop when you're done (max {seconds} seconds).",
        voiceIntroLiveDescription: "Your {seconds}-second intro is live on your card.",
        voiceIntroOverLimitDescription: "Your {seconds}-second intro is hidden because intros can be up to {max} seconds. Renew Supporter to show it again, or record a shorter one.",
        voiceIntroUpsell: "Record up to <strong>{seconds} seconds</strong> with <premiumLink>Supporter</premiumLink>.",
        voiceIntroRecordLabel: "Record voice intro",
        voiceIntroStopLabel: "Stop recording",
        voiceIntroPendingDescription: "Your {seconds}-second clip will go on your card with your profile.",
        voiceIntroPublishError: "Your profile was saved, but your voice intro was not. Save again to retry, or discard the change.",
        voiceIntroDiscardLabel: "Discard",
        voicePlayerPlay: "Play voice intro",
        voicePlayerPause: "Pause voice intro",
        voicePlayerSeek: "Seek voice intro",
        voicePlayerPosition: "{time} of {total}",
        voicePlayerVolume: "Volume",
        voicePlayerMenu: "Voice intro actions",
        voicePlayerDownload: "Download",
        voicePlayerPlayError: "This clip could not be played.",
        voicePlayerDownloadError: "This clip could not be downloaded.",
        voiceIntroDeleteLabel: "Remove voice intro",
        voiceIntroMicError: "Can\u2019t use the microphone. Check your browser\u2019s microphone permissions.",
        voiceIntroError: "Voice intro could not be saved. Please try again.",
        voiceIntroAudience: "Anyone who can see your profile can play your voice intro.",
        privacySettings: "Privacy settings",
        privacySettingsDescription: "Choose whether your profile appears in search results, what it shows, and who can copy your Discord username.",
        allowAnonymousCopyingLabel: "Allow guests to copy your username",
        allowAnonymousCopyingDescription: "Let users who aren't logged in copy your Discord username.",
        displayTimezoneLabel: "Display timezone",
        displayAvailabilityLabel: "Display availability",
        statusPublic: "Public",
        statusUnlisted: "Unlisted",
        makeProfilePublicLabel: "Make profile public",
        makeProfilePublicDescription: "Your profile appears in Discovery. People can also view it using the share link.",
        saveSuccess: "Profile saved.",
        saveError: "Profile could not be saved. Please try again.",
        bumpProfile: "Bump",
        insightsTitle: "Profile insights",
        insightsViews: "Views (30d)",
        insightsCopies: "Username copies (30d)",
        insightsShares: "Shares (30d)",
        insightsSaves: "Saves",
        insightsUpsell: "See how often your profile gets viewed, copied, shared, and saved with Supporter.",
        boostProfile: "Boost",
        boostMenuActive: "Active",
        boostClose: "Close",
        boostLead: "Your card ranks higher in Discovery for 12 hours.",
        boostNow: "Boost now",
        boostRunning: "Boost running",
        boostNoneLeft: "No boosts left this month",
        boostFineRunning: "You can boost again once this one ends.",
        boostFineDepleted: "Your boosts refill at the start of next month.",
        boostAllowanceHeading: "This month\u2019s boosts",
        boostAllowanceCount: "<b>{left}</b> of {total} left",
        boostTileReady: "Unused",
        boostTileLive: "Active",
        boostTileUsed: "Used",
        boostEndsToday: "Ends today at {time}",
        boostEndsTomorrow: "Ends tomorrow at {time}",
        boostUnitHours: "hours",
        boostUnitMinutes: "min",
        boostUnitSeconds: "sec",
        boostClockLabel: "{hours} hours {minutes} minutes left",
        boostRefillTo: "Back to {count} on <b>{date}</b>",
        boostRefillDays: "in {count, plural, one {# day} other {# days}}",
        boostRefillHours: "in {count}h",
        boostErrorActive: "A boost is already active.",
        boostErrorNone: "You\u2019ve used all your boosts this month.",
        boostActive: "Boost active",
        boostError: "Boost could not be applied. Please try again.",
        viewPublicProfile: "View public profile",
        deleteProfile: "Delete profile",
        deleteProfileCancel: "Cancel",
        deletingProfile: "Deleting profile...",
        deleteProfileConfirmation: "You can\u2019t restore a deleted profile.",
        deleteError: "Profile could not be deleted. Please try again.",
        profileOptions: "Profile options",
        removeTag: "Remove {tag}",
        livePreview: "Live preview",
        previewPrimaryFallback: "Native language",
        previewBioFallback: "Your bio preview will appear here.",
        previewNoTags: "No tags yet",
        cardStyle: "Card style",
        discordCardTitle: "Discord card",
        discordCardDescription: "Choose the layout for the card shown by the Polycord bot\u2019s /profile command.",
        discordCardPreviewLabel: "Preview",
        discordCardFreeLabel: "Free",
        discordCardPremiumLabel: "Supporter",
        discordCardHintFree: "Every layout uses your banner colour. Tap a Supporter layout to preview it.",
        discordCardHintPremium: "Every layout uses your banner colour.",
        discordCardTeaseUpsell: "The <strong>{layout}</strong> layout is only available with <premiumLink>Supporter</premiumLink>.",
        discordCardLockedLayout: "{layout} (Supporter)",
        discordCardPreviewAria: "{layout} card preview",
        discordCommandUsed: "<username>{name}</username> used <command>profile</command>",
        discordApp: "APP",
        discordToday: "Today at {time}",
        discordCardLayoutLabel: "Layout",
        discordCardCancelPreview: "Cancel preview",
        discordCardSeePremium: "See Supporter",
        bannerColourLabel: "Banner colour",
        bannerColourSwatch: "{color} banner colour",
        bannerThemeSwatch: "{color} banner theme",
        bannerThemeLockedSwatch: "{color} banner theme (Supporter)",
        cardColorHintPremium: "The colour or gradient you choose appears in the banner at the top of your card.",
        cardColorTeaseUpsell: "The <strong>{theme}</strong> theme is only available with <premiumLink>Supporter</premiumLink>.",
        cardColorCustomPreviewUpsell: "With <premiumLink>Supporter</premiumLink> you can use this <strong>custom gradient</strong> on your banner.",
        supporterPreviewSaveError: "Preview only. Clear it or choose a Free option to save.",
        customPreviewOnlyNote: "Preview only. Saving this needs Supporter.",
        previewOnlyTag: "Preview only",
        accentColourHintFree: "With <premiumLink>Supporter</premiumLink>, you can customise the colour of labels and icons on your card.",
        customGradientPickerLabel: "Choose gradient colours",
        gradientStartStop: "Start colour",
        gradientEndStop: "End colour",
        colourBoardLabel: "Colour saturation and brightness",
        colourHueLabel: "Colour hue",
        colourHexLabel: "Hex colour code",
        colourPreviewLabel: "Selected colour preview",
        colourEyedropperLabel: "Pick from screen",
        accentColourLabel: "Accent colour",
        accentPickerLabel: "Choose accent colour",
        accentReset: "Reset to auto",
        accentColourHint: "Changes the colour of labels and icons on your card. The automatic setting picks a colour that suits your banner.",
        cardColorSky: "Sky",
        cardColorPink: "Pink",
        cardColorSlate: "Slate",
        cardColorIndigo: "Indigo",
        cardColorGold: "Gold",
        cardColorDusk: "Dusk",
        cardColorRose: "Rose",
        cardColorBlue: "Blue"
    },
    ProfileGuide: {
        open: "Guide",
        back: "Back",
        next: "Next",
        done: "Done",
        step: "Step {n} of {total}",
        example: "Example",
        steps: {
            native: {
                title: "Native language",
                text: "Choose your native language, or the one you speak best or prefer.",
                example: "Japanese"
            },
            learning: {
                title: "Languages you are learning",
                text: "Add the languages you are learning and choose a level for each.",
                example: "English, Intermediate"
            },
            bio: {
                title: "Bio",
                text: "Say what you want to practice and what you can help with.",
                example: "Hi! I'm looking for someone to practice conversation with. Nice to meet you."
            },
            voice: {
                title: "Voice intro",
                text: "Record a self-introduction that lets people hear your voice and how you speak.",
                example: "Hi, nice to meet you."
            },
            tags: {
                title: "Tags",
                text: "Add your hobbies and interests as tags. Pick from the suggestions or type your own.",
                example: "Anime, Cooking, Photography"
            },
            freeTime: {
                title: "Free time",
                text: "Choose the days and hours you are usually online and free. A time zone is needed to set this.",
                example: "Weekdays, 06:00 to 09:00"
            },
            country: {
                title: "Country",
                text: "Choose where you live. You can set your time zone here too."
            },
            localTime: {
                title: "Show my local time",
                text: "Turn this on to show your current local time on your card."
            },
            discordCard: {
                title: "Discord card",
                text: "The image the Polycord bot posts when someone uses /profile in a server. Tap it to choose a layout."
            },
            bump: {
                title: "Bump",
                text: "Only public profiles can be bumped. Tap Bump profile to appear at the top of Discovery. You can bump every 3 hours, or every 90 minutes with Supporter."
            }
        }
    },
    DiscordCard: {
        botName: "Polycord",
        currently: "Currently {time}",
        layoutClassic: "Classic card",
        layoutRank: "Rank card",
        layoutSplit: "Split",
        layoutGreeting: "Greeting bubbles",
        layoutMirror: "Mirror",
        layoutPhoto: "Photo panel",
        layoutWatermark: "Watermark",
        layoutBleed: "Bleed",
        layoutDiagonal: "Diagonal",
        layoutCharacterSelect: "Character select",
        layoutExchangePass: "Exchange pass",
        layoutSplitFlap: "Split-flap",
        layoutMetal: "Metal card",
        layoutOrbit: "Orbit",
        layoutNowPlaying: "Now playing",
        native: "Native language",
        learning: "Learning",
        speaks: "Native language",
        localTime: "{country} \xB7 local time",
        nativeWith: "Native \xB7 {language}",
        learningWith: "Learning \xB7 {language}",
        learningLevel: "Learning \xB7 {level}",
        nativeSuffix: "{language} \xB7 Native",
        homeNative: "Native language",
        levelShort: "LV \xB7 {level}",
        player: "P1",
        passTitle: "Language exchange pass",
        passenger: "Passenger",
        handleLabel: "Username",
        freeTime: "Free time",
        interests: "Interests",
        localTimeIn: "Local time \xB7 {country}",
        level: "Level",
        available: "Available",
        nowPlaying: "Now playing",
        abbrAny: "Daily",
        abbrWeekdays: "Wkdy",
        abbrWeekends: "Wknd"
    },
    Settings: {
        savedTitle: "Saved",
        savedDescription: "Your change is live.",
        saveFailedTitle: "Couldn't save",
        sessionExpired: "Your session expired. Log in again to save changes.",
        privacyAlertsTitle: "Privacy & alerts",
        privacyPublic: "Public",
        privacyUnlisted: "Unlisted",
        notificationsOn: "{count} on",
        devTitle: "Developer",
        devOwnerTitle: "Owner",
        devOff: "Off",
        devReloadTitle: "Reload required",
        devReloadDescription: "Saved changes take effect on the next page load.",
        devReloadButton: "Reload",
        devDiagnosticsTitle: "Diagnostics",
        devRenderingTitle: "Rendering",
        loadTracingLabel: "Page load tracing",
        discoverySkeletonLabel: "Discovery skeleton loading",
        premiumActive: "Active",
        premiumFreePlan: "Not active",
        premiumYourPlan: "Active",
        save: "Save",
        logout: "Log out",
        blockedUsersTitle: "Blocked accounts",
        blockedUsersSearchLabel: "Search blocked accounts by name or username",
        blockedUsersSearchPlaceholder: "Search by name or username",
        blockedUsersNoMatches: "No blocked accounts match that search.",
        blockedUsersLoading: "Loading blocked accounts...",
        blockedUsersEmpty: "You have no blocked accounts.",
        blockedUsersLoadError: "Couldn't load blocked accounts.",
        blockedUsersRetry: "Try again",
        blockedUsersUnblockError: "Couldn't unblock this account. Try again.",
        unblockUser: "Unblock",
        unblockUserLabel: "Unblock {name}",
        unblockingUser: "Unblocking...",
        unblockDialogTitle: "Unblock {name}?",
        unblockDialogDescription: "You\u2019ll be able to view each other\u2019s profiles again. If {name}\u2019s profile is public, you can also find it in Discovery.",
        unblockCancel: "Cancel",
        blockedUserHandle: "@{username}",
        previewBlockedUser: "Profile",
        previewBlockedUserLabel: "Show {name}'s profile",
        blockedPreviewTitle: "Profile preview",
        settingsTitle: "Settings",
        accountTitle: "Account",
        privacyTitle: "Privacy",
        appearanceTitle: "Language and formats",
        updateDiscordConnectionLabel: "Update Discord connection",
        updateDiscordButton: "Update connection",
        premiumMembershipLabel: "Supporter",
        manageSubscriptionButton: "Manage subscription",
        viewPlansButton: "View benefits",
        premiumTitle: "Supporter",
        premiumOfferNote: "$2.99 a month in the Polycord Discord server.",
        premiumOfferNoteStore: "$2.99 a month in the Polycord Discord server or the Polycord app's store.",
        premiumSubscribeButton: "Subscribe in server",
        premiumStoreButton: "Subscribe in app",
        premiumTag: "Supporter",
        compareTableLabel: "Free and Supporter comparison",
        compareFeatureHeader: "Feature",
        compareFreeHeader: "Free",
        comparePremiumHeader: "Supporter",
        compareNoValue: "No",
        compareBumpFeature: "Time between bumps",
        compareBumpSub: "Bumping moves your profile up in Discovery.",
        compareBumpFree: "Every 3 hours",
        compareBumpPremium: "Every 90 minutes",
        compareBoostsFeature: "Profile boosts",
        compareBoostsSub: "Boost your card higher in Discovery. One boost can be active at a time. Your remaining boosts reset at midnight UTC on the first of each month.",
        compareBoostsFree: "{free} per month",
        compareBoostsPremium: "12 hours \xD7 {premium} per month",
        compareLanguagesFeature: "Target languages",
        compareLanguagesFree: "Up to 2",
        compareLanguagesPremium: "Up to 10",
        compareTagsFeature: "Profile tags",
        compareTagsFree: "Up to 5",
        compareTagsPremium: "Up to 8",
        compareColoursFeature: "Card colours",
        compareColoursFree: "3 flat colours",
        compareColoursPremium: "Gradient themes",
        compareCustomColoursFeature: "Custom card colours",
        compareCustomColoursPremium: "Custom gradients and accent colours",
        compareLayoutsFeature: "Discord card layouts",
        compareLayoutsSub: "Layouts for the profile card shown by the Polycord bot\u2019s /profile command",
        compareLayoutsFree: "{free} layouts",
        compareLayoutsPremium: "{premium} layouts",
        compareVoiceFeature: "Voice intro",
        compareVoiceFree: "Up to {free} seconds",
        compareVoicePremium: "Up to {premium} seconds",
        compareCopyFeature: "Username copy alerts",
        compareCopyFree: "Name hidden",
        compareCopyPremium: "Name shown for logged-in users who aren\u2019t browsing anonymously",
        compareViewFeature: "Profile view alerts",
        compareViewPremium: "Name shown for logged-in users who aren\u2019t browsing anonymously",
        compareInsightsFeature: "Profile insights",
        compareInsightsSub: "Views, username copies and shares over the past 30 days, plus current saves",
        compareInsightsPremium: "Views, copies, shares and saves",
        applicationLanguageLabel: "App language",
        timeFormatLabel: "Time format",
        timeFormat12hr: "12-hour",
        timeFormat24hr: "24-hour",
        languageDisplayLabel: "Language name format",
        languageDisplayLong: "Full names",
        languageDisplayShort: "Short codes",
        hideProfileVisitsLabel: "Browse profiles anonymously",
        hideProfileVisitsDescription: "Hide your name and avatar in alerts when you view or share a profile or copy a Discord username.",
        notificationsTitle: "Notifications",
        pushNotificationsLabel: "Push notifications",
        pushNotificationBody: "You have a new notification in Polycord.",
        pushPermissionDenied: "Notifications are blocked in your browser. Allow them in your browser settings.",
        pushUnsupported: "Push notifications are not available in this browser.",
        pushError: "Push notifications could not be enabled. Please try again.",
        profileInteractionAlertLabel: "Username copy alerts",
        profileViewAlertLabel: "Profile view alert",
        profileViewAlertDescriptionPremium: "Notify me when someone views my profile. Shows their name if they're logged in, unless they browse anonymously.",
        profileViewAlertDescriptionFree: "Notify me when someone views my profile. Shows their name if they're logged in, unless they browse anonymously.",
        saveSettings: "Save",
        saving: "Saving...",
        unsavedChanges: "You have unsaved changes",
        saveError: "Could not save your settings. Please try again.",
        profileSaveRequired: "Save your profile in the editor to make it public again.",
        discard: "Discard",
        makeProfilePublicLabel: "Make profile public",
        makeProfilePublicDescription: "Your profile appears in Discovery. People can also view it using the share link.",
        allowAnonymousCopyingLabel: "Allow guests to copy your username",
        allowAnonymousCopyingDescription: "Let users who aren't logged in copy your Discord username.",
        displayTimezoneLabel: "Display timezone",
        productAnalyticsLabel: "Share usage data",
        productAnalyticsDescription: "Polycord collects usage data linked to your account to improve the service. Turn this off to stop that collection while you\u2019re logged in.",
        appLanguagePlaceholder: "Select app language",
        exportDataLabel: "Export account data",
        exportDataDescription: "Download a JSON file with your account information, profile, settings, voice intro, saved profiles, blocks, reports you submitted, inbox status, boosts, push notification registrations, Supporter records, and account-linked usage history. The file excludes other people\u2019s private data and push delivery credentials.",
        exportDataButton: "Download data",
        exportingData: "Preparing your download...",
        exportDataSuccess: "Download started.",
        exportDataError: "Couldn\u2019t download your account data. Try again.",
        deleteAccountLabel: "Delete account",
        deleteAccountDescription: "Delete your Polycord account and log out on all devices. Logging in with Discord again can create a new account. Deleted data stays deleted, and moderation restrictions still apply. To revoke Discord authorization, remove Polycord from Authorized Apps in Discord\u2019s user settings.",
        deleteAccountButton: "Delete account",
        deletingAccount: "Deleting account...",
        cancelDeleteAccount: "Cancel",
        deleteAccountConfirmationLabel: "Type DELETE to confirm",
        deleteAccountConfirmationPlaceholder: "DELETE",
        deleteAccountRetentionNote: "We delete your account, profile, settings, voice intro, saved profiles, blocks, reports involving your account, inbox notifications, subscription records stored by Polycord, boosts, and push notification registrations.\n\nWe keep usage, moderation, and abuse-prevention logs after unlinking them from your account. Metadata, notes, anonymous identifiers, and IP addresses may remain. Rate limits, restrictions tied to your Discord ID, Discord Supporter records, your display name and avatar already recorded in other people\u2019s inboxes, payment provider records, and backups remain.",
        deleteAccountError: "Account could not be deleted. Please try again.",
        supporterViaDiscord: "Supporter via Discord server",
        supporterViaApp: "Supporter via Discord app",
        supporterDiscordBilling: "Change or cancel it in Discord under User Settings > Subscriptions.",
        supporterDiscordEnds: "Access ends {date}",
        supporterComplimentary: "Granted Supporter",
        premiumGrantEnds: "Grant ends {date}"
    },
    Analytics: {
        title: "Usage analytics",
        subtitle: "Recorded activity over the last {days} days.",
        totalEvents: "Total events",
        uniqueUsers: "Accounts with recorded events",
        eventTypes: "Event types recorded",
        emptyTitle: "No events recorded",
        emptyDescription: "Events appear here as they\u2019re recorded.",
        funnelTitle: "Sign-ups and setup",
        funnelDescription: "Each event count is shown as a percentage of sign-ups for the period.",
        dailyTitle: "Daily event counts (last {days} days)",
        eventVolumeTitle: "Event counts by type",
        recentTitle: "Recent events",
        audienceAuthenticated: "Logged in",
        audienceAnonymous: "Anonymous",
        eventAuthSignup: "Account sign-ups",
        eventAuthLogin: "Logins",
        eventOnboardingStart: "Setup starts",
        eventOnboardingComplete: "Setup completions",
        eventProfileSave: "Own profile saves",
        eventProfileBump: "Profile bumps",
        eventDiscoveryView: "Discovery views",
        eventProfileView: "Profile views",
        eventUsernameCopy: "Username copies",
        eventSaveFavorite: "Other profile saves",
        eventIntroRequest: "Introduction requests",
        eventReport: "Reports",
        eventBlock: "Blocks",
        eventPremiumUpgrade: "Upgrades to Supporter"
    },
    Discovery: {
        copyNamedUsername: "Copy {name}'s username",
        detailPrimary: "Native language",
        pageEyebrow: "Discovery",
        pageTitle: "Find a language partner on Discord",
        pageDescription: "Browse public Polycord profiles, then log in when you are ready to create your own profile or manage your account.",
        authErrorTitle: "Couldn\u2019t log in with Discord",
        authErrorDescription: "Try logging in again.",
        authErrorSuspendedTitle: "Your account is suspended",
        authErrorSuspendedDescription: "You can\u2019t log in to Polycord until your suspension ends. You can log in again once it ends.",
        connectOnDiscord: "Connect on Discord",
        viewProfile: "Profile",
        languagesLabel: "Languages",
        allLanguages: "All languages",
        tagsLabel: "Tags",
        locationValue: "{location}",
        currentlyTime: "Currently {time}",
        dummyChip: "Dummy",
        descriptionLabel: "Description",
        descriptionMore: "Read more",
        descriptionLess: "Read less",
        availabilityDayAny: "Any day",
        availabilityDayWeekdays: "Weekdays",
        availabilityDayWeekends: "Weekends",
        availabilityAnyTime: "any time",
        availabilityTimeSeparator: "to",
        availabilityViewerSuffix: "your local time",
        feedLoadingLabel: "Loading profiles",
        emptyStateTitle: "No matching profiles found",
        emptyStateDescription: "Try adjusting your filters or check back later.",
        emptyFeedDescription: "There are no public profiles yet. Create and publish yours to be the first to appear in Discovery.",
        retryFeed: "Try again",
        resultsHeading: "Language partners",
        viewerLoading: "Loading your account",
        feedErrorTitle: "We couldn't load profiles",
        feedErrorDescription: "Something went wrong while loading public profiles. Refresh the page to try again.",
        resultsSearching: "Searching...",
        resultsCount: "{count, plural, one {# partner} other {# partners}}",
        onboardingPromptTitle: "Finish your language profile",
        onboardingPromptProgress: "{completion}% complete.",
        onboardingPromptStillNeeded: "Still needed: {fields}.",
        onboardingPromptReady: "All required fields are complete. Publish your profile to finish.",
        onboardingPromptDismiss: "Dismiss onboarding prompt",
        onboardingFieldPrimaryLanguage: "Native language",
        onboardingFieldTargetLanguage: "target language",
        onboardingFieldBio: "bio",
        copyUsername: "Copy username",
        copied: "Copied!",
        copiedToClipboard: "{username} copied to clipboard",
        signInToViewUsername: "Log in to view the username.",
        cardMenu: "Card menu",
        showMoreLanguages: "Show {count} more languages",
        shareProfile: "Share",
        reportProfile: "Report",
        blockProfile: "Block",
        blockDialogTitle: "Block {name}?",
        blockDialogDescription: "{name}\u2019s profiles will no longer appear in your Discovery feed and neither of you will be able to interact with the other. You can unblock them anytime under Blocked accounts in Settings.",
        blockCancel: "Cancel",
        blockConfirm: "Block",
        moderateProfile: "Moderate",
        blockingProfile: "Blocking {name}...",
        voiceIntroPlay: "Play voice intro",
        voiceIntroStop: "Stop voice intro",
        searchPlaceholder: "Search names, languages, country, tags, descriptions...",
        searchLabel: "Search profiles",
        tagCloudLabel: "Popular tags",
        tagCloudSelected: "{count} selected",
        tagCloudLimit: "Maximum of {max} tags selected",
        sortLabel: "Sort",
        sortByLabel: "Sort by",
        layoutLabel: "Card layout",
        layoutPacked: "Packed",
        layoutAligned: "Aligned tops",
        sortLastBumped: "Last bumped",
        sortOldestBumped: "Oldest bumped",
        sortNameAsc: "Name (A-Z)",
        sortNameDesc: "Name (Z-A)",
        sortMostOverlap: "Most availability overlap",
        paginationLabel: "Page {page} of {total}",
        paginationPrevious: "Previous page",
        paginationNext: "Next page",
        filterPrimaryLanguage: "Native language",
        filterTargetLanguage: "Target language",
        filterCountry: "Country",
        filterTags: "Tags",
        filterProficiency: "Proficiency",
        filterTimezone: "Timezone",
        filterAvailability: "Availability",
        filterSelectLanguage: "Select language",
        filterSelectCountry: "Select country",
        filterCancel: "Cancel",
        filterApply: "Apply",
        filterSelectTag: "Select tag",
        filterSelectLevel: "Select level",
        filterSelectTimezone: "Select timezone",
        filterSelectAvailability: "Select availability",
        filterAvailableNow: "Available now",
        filterVoiceIntro: "Voice intro",
        filterSelectVoiceIntro: "Select voice intro",
        filterHasVoiceIntro: "Has voice intro",
        filterOverlapsWithMe: "Overlapping availability",
        filterSearchPlaceholder: "Search...",
        filterClear: "Clear",
        filterNoResults: "No results found",
        saveProfile: "Save",
        unsaveProfile: "Unsave",
        saveLoginTitle: "Log in to save profiles",
        saveLoginDescription: "Log in with Discord to keep profiles you want to revisit.",
        saveError: "Couldn't update saved profiles",
        saveErrorDescription: "Something went wrong. Please try again.",
        shareCopiedTitle: "Profile link copied",
        shareCopiedDescription: "The public profile link is on your clipboard.",
        shareErrorTitle: "Couldn't share profile",
        shareErrorDescription: "Something went wrong. Please try again.",
        reportDialogTitle: "Report profile",
        reportDialogDescription: "Why are you reporting this profile?",
        reportDialogDescriptionNamed: "Select a reason for reporting {name}\u2019s profile.",
        reportReasonLegend: "Reason",
        reportReasonSpam: "Spam or scam",
        reportReasonHarassment: "Harassment or hateful conduct",
        reportReasonInappropriate: "Inappropriate content",
        reportReasonImpersonation: "Impersonation or fake profile",
        reportReasonDisruptive: "Disruptive or troll profile content",
        reportReasonOfftopic: "Dating or not about language learning",
        reportReasonOther: "Something else",
        reportDetailsLabel: "Additional details (optional)",
        reportDetailsPlaceholder: "Add any context that will help us review this report.",
        reportSubmit: "Submit report",
        reportCancel: "Cancel",
        reportAlsoBlock: "Also block this user",
        reportAlsoBlockDescription: "You\u2019ll no longer see this user\u2019s profile.",
        reportLoginTitle: "Log in to report profiles",
        reportLoginDescription: "Log in with Discord to report this profile.",
        reportSuccessTitle: "Report submitted",
        reportSuccessDescription: "Thanks for helping keep Polycord safe. ",
        reportErrorTitle: "Couldn't submit report",
        reportErrorDescription: "Something went wrong. Please try again.",
        reportCooldownTitle: "Too many reports",
        reportCooldownDescription: "You've reached the report limit. Please try again later.",
        blockLoginTitle: "Log in to block users",
        blockLoginDescription: "Log in with Discord to block this user.",
        blockSuccessTitle: "User blocked",
        blockSuccessDescription: "You\u2019ll no longer see their profile in Discovery.",
        blockUndo: "Undo",
        blockErrorTitle: "Couldn't block user",
        blockErrorDescription: "Something went wrong. Please try again.",
        unblockErrorTitle: "Couldn't undo block",
        unblockErrorDescription: "Something went wrong. Please try again.",
        bumpedJustNow: "just now",
        bumpedMinutesAgo: "{count, plural, one {# minute ago} other {# minutes ago}}",
        bumpedHoursAgo: "{count, plural, one {# hour ago} other {# hours ago}}",
        bumpedDaysAgo: "{count, plural, one {# day ago} other {# days ago}}",
        bumpSuccessTitle: "Profile bumped",
        bumpSuccessDescription: "Your profile moved up in Discovery.",
        bumpCooldownTitle: "It\u2019s too soon to bump again",
        bumpCooldownDescription: "You can bump again in {time}.",
        bumpCooldownMinutes: "{count, plural, one {# minute} other {# minutes}}",
        bumpCooldownHours: "{count, plural, one {# hour} other {# hours}}",
        bumpCooldownHoursMinutes: "{hours, plural, one {# hour} other {# hours}} {minutes, plural, one {# minute} other {# minutes}}",
        bumpNeedsProfileTitle: "Make your profile public first",
        bumpNeedsProfileDescription: "Only public profiles can be bumped.",
        bumpMakePublicAction: "Make public",
        bumpPrivateHintTitle: "Your profile is private",
        bumpPrivateHintDescription: "Make it public to appear in Discovery.",
        bumpErrorTitle: "Couldn't bump profile",
        bumpErrorDescription: "Something went wrong. Please try again.",
        bumpHintTitle: "Press Bump to get seen",
        bumpHintDescription: "New profiles show up in Discovery after their first bump. Press the highlighted button to put yours at the top.",
        bumpHintLater: "Later",
        copyFailed: "Copy failed. Try again or copy this username manually: {username}",
        searchClear: "Clear search",
        tagCloudMore: "+{count} more",
        tagCloudLess: "Show less",
        tagMatchLabel: "Tag matching",
        tagMatchAny: "Any",
        tagMatchAll: "All",
        removeFilter: "Remove {label}",
        filtersButton: "Filters",
        filterSheetTitle: "Filters",
        filterSheetBack: "Back",
        filterSheetAny: "Any",
        filterSheetSelected: "{count} selected",
        filterSheetLanguages: "Languages",
        filterSheetLocationTime: "Location and time zone",
        filterSheetTags: "Tags",
        filterSheetShowResults: "Show results",
        filterSheetNoMatches: "No matches",
        filterSheetShow: "{count, plural, one {Show # profile} other {Show # profiles}}",
        backToTop: "Back to top",
        loadMore: "Show more",
        endOfResults: "You\u2019ve reached the end of the results.",
        boostedBadge: "Boosted",
        sponsored: "Sponsored"
    },
    Saved: {
        title: "Saved profiles",
        emptyTitle: "No saved profiles yet",
        emptyDescription: "Choose \u201CSave profile\u201D from the profile card menu.",
        emptyAction: "Browse profiles",
        noMatchesDescription: "No saved profiles match. Try a different search or change your filters.",
        errorTitle: "Couldn\u2019t load your saved profiles",
        errorDescription: "If it still won\u2019t load, contact us in the Polycord Discord server.",
        errorRetry: "Try again"
    },
    PublicProfile: {
        loading: "Loading profile...",
        backToDiscovery: "Back to Discovery",
        backToSaved: "Back to saved profiles",
        backToEditor: "Back to profile editor",
        copyProfileLink: "Copy profile link",
        moreActions: "More actions",
        bumped: "Bumped {time}",
        speaks: "Speaks",
        learning: "Learning",
        from: "Country",
        theirTime: "Local time",
        premium: "Supporter",
        native: "Native language",
        sameTime: "Same time as you",
        hoursAhead: "{hours}h ahead",
        hoursBehind: "{hours}h behind",
        you: "You",
        notSet: "Not available",
        nowTime: "now {time}",
        overlap: "{duration} overlap",
        durationHours: "{hours}h",
        durationMinutes: "{minutes}m",
        durationHoursMinutes: "{hours}h {minutes}m",
        blockedTitle: "You blocked this user",
        blockedDescription: "This profile is now hidden from your Discovery results.",
        notFoundTitle: "This profile is not available",
        notFoundDescription: "The profile may have been hidden or deleted.",
        backToDiscover: "Back to Discovery",
        metaTitle: "Polycord | {name}",
        metaDescription: "{name} speaks {primary} and is learning {targets}. Find language partners on Polycord."
    },
    DiscoveryStories: {
        gridTitle: "Find your next language partner",
        gridDescription: "Browse highlighted profiles from the community. Each learner lists their language pair, bio, and availability so you can connect quickly.",
        bumpFiveHours: "5 hours ago",
        bumpTwoDays: "2 days ago",
        bumpOneWeek: "1 week ago"
    },
    Footer: {
        brand: "Polycord",
        tagline: "Find language exchange partners on Discord.",
        safetyNote: "Polycord is a place to find language exchange partners. Any conduct that violates Discord\u2019s Terms of Service is prohibited here.",
        exploreHeading: "Explore",
        homeLink: "Discovery",
        savedLink: "Saved profiles",
        settingsLink: "Settings",
        advertiseLink: "Advertise",
        legalHeading: "Terms and policies",
        languageHeading: "Language",
        copyright: "\xA9 {year} Polycord. All rights reserved.",
        notAffiliated: "Polycord is not affiliated with Discord Inc.",
        joinDiscord: "Join Discord server"
    },
    Advertise: {
        title: "Reach people learning languages on Discord",
        intro: "Polycord is where people find language exchange partners on Discord. Sponsored spots on Discovery, the partner search page, are booked {days} days at a time.",
        audienceTitle: "Who uses Polycord",
        profilesLabel: "Public profiles",
        activeLabel: "Bumped in the last 30 days",
        count: "{count, number}+",
        speakTitle: "Languages people speak",
        learnTitle: "Languages people are learning",
        countriesTitle: "Countries",
        share: "{share, number}%",
        audienceNote: "Counted from Polycord profiles only. Totals are rounded down to the nearest 10, and groups under {min} profiles are left out.",
        placementsTitle: "Placements",
        cardTitle: "Sponsored card",
        cardDescription: "A portrait image in the profile grid, once per page of 9 profiles. Up to {limit} sponsors share it and rotate on each visit.",
        bannerTitle: "Banner",
        bannerDescription: "A wide image below the search filters on every Discovery page. One sponsor at a time.",
        price: "{price} per {days} days",
        cardImage: "Image: {width} \xD7 {height}",
        bannerImage: "Images: {wideWidth} \xD7 {wideHeight} from 768px wide, {phoneWidth} \xD7 {phoneHeight} on phones",
        rulesTitle: "Rules",
        imageRulesTitle: "Images",
        imageRule1: "PNG, JPG or WebP. Static, 1 MB or less.",
        imageRule2: "Exactly the placement's size.",
        imageRule3: "Text at least 48px tall.",
        imageRule4: "Top-right 400 \xD7 130px left clear for the Sponsored label.",
        imageRule5: "Alt text in the ad's language.",
        contentRulesTitle: "Content",
        contentRule1: "Suitable for ages 13 and up.",
        contentRule2: "No dating, adult content or gambling.",
        contentRule3: "We reserve the right to refuse or remove any ad.",
        reportingTitle: "Statistics",
        reporting: "You get the total views and clicks for your booking. Ads are served by Polycord with no tracking cookies or third-party scripts, and views and clicks are counted without recording who saw or clicked.",
        supporterNote: "Supporters don't see sponsored spots.",
        contactTitle: "Book a spot",
        contact: "To book a spot or ask a question, message us in the Polycord Discord server with the placement, the dates you want and the link for the ad. Payment is arranged with us directly, not through Discord.",
        contactButton: "Message us on Discord"
    },
    Legal: {
        eyebrow: "Terms and policies",
        lastUpdated: "Last updated {date}",
        termsTitle: "Terms of Service",
        privacyTitle: "Privacy Policy",
        guidelinesTitle: "Community Guidelines"
    },
    Navigation: {
        backToDiscovery: "Back to Discovery",
        dockLabel: "Main",
        dockDiscover: "Discovery",
        dockInbox: "Inbox",
        dockInboxUnread: "Inbox, {count} unread",
        dockSettings: "Settings",
        dockYourCard: "Your card",
        dockBump: "Bump profile"
    },
    WarningPresets: {
        spam: "We reviewed a report and found that you posted spam or unsolicited advertising. This goes against the <guidelines>Community Guidelines</guidelines> and makes it harder for people to find real language partners.\n\nKeep your profile and messages about finding language partners, and stop posting promotions.",
        harassment: "We reviewed a report and found that you insulted or harassed members, or kept contacting members who didn't want to be contacted. This goes against the <guidelines>Community Guidelines</guidelines> and makes Polycord feel unsafe for the people who use it.\n\nPeople come here from many countries and at every level of fluency. Be patient, respect other people's boundaries, and stop contacting anyone who has asked you to stop.",
        hate: "We reviewed a report and found that you shared hate speech, discriminatory abuse, or threats. This goes against the <guidelines>Community Guidelines</guidelines> and makes Polycord feel unsafe for the people who use it.\n\nRemove anything like this from your profile and don't do it again.",
        inappropriate: "We reviewed a report and found sexual or other NSFW content on your profile. This goes against the <guidelines>Community Guidelines</guidelines> and doesn't belong in a community for learning languages together.\n\nRemove this content and keep your profile appropriate for everyone.",
        impersonation: "We reviewed a report and found misleading claims about who you are, or content that impersonates someone else. This goes against the <guidelines>Community Guidelines</guidelines> and makes it hard for members to trust who they're talking to.\n\nRemove anything like this from your profile and present yourself honestly.",
        privacy: "We reviewed a report and found that you shared someone's personal information without their consent, or pressured members to share private details. This goes against the <guidelines>Community Guidelines</guidelines> and puts people on Polycord at risk.\n\nRemove this information from your profile if it's there, and respect other people's privacy.",
        offtopic: "We reviewed a report and found that you're using Polycord for dating, hookups, or something else unrelated to language learning. This goes against the <guidelines>Community Guidelines</guidelines> and gets in the way of people looking for language partners.\n\nUpdate your profile to focus on language exchange.",
        reportAbuse: "We found that your account sent an unusually large number of reports in a short time. Unfounded or excessive reports slow down our review of real problems.\n\nOnly report profiles that break the <guidelines>Community Guidelines</guidelines>.",
        bumpAbuse: "We found an unusually large number of bump attempts from your account in a short time. Bumps are limited so every profile gets a fair chance in Discovery.\n\nBump only after your cooldown ends, and don't use scripts or other tools to bump automatically.",
        scraping: "We found that your account copied an unusually large number of usernames in a short time. Collecting member information in bulk is against the <guidelines>Community Guidelines</guidelines>.\n\nOnly copy the usernames of people you want to contact."
    },
    WarningNotice: {
        eyebrow: "Note from moderation",
        titles: {
            harassment: "Harassment offense warning",
            spam: "Spam offense warning",
            hate: "Hate speech offense warning",
            inappropriate: "Inappropriate content offense warning",
            impersonation: "Impersonation offense warning",
            privacy: "Privacy offense warning",
            offtopic: "Off-topic use offense warning",
            reportAbuse: "Report abuse offense warning",
            bumpAbuse: "Bump abuse offense warning",
            scraping: "Username scraping offense warning",
            custom: "Warning"
        },
        guidelines: "This goes against the <guidelines>Community Guidelines</guidelines>.",
        acknowledge: "I've read and understood this warning",
        fine: "This is only a warning. No other action has been taken. If this continues, your profile may be hidden and your account suspended or banned.",
        continue: "Continue",
        close: "Close"
    },
    Banned: {
        wordmarkAlt: "Polycord",
        eyebrow: "Note from moderation",
        title: "You have been banned",
        paragraph: "Access to Polycord was blocked for a Community Guidelines violation.",
        reasonLabel: "Reason",
        reason: "Guidelines violation",
        dateLabel: "Ban date",
        referenceLabel: "Reference number",
        appealTitle: "Appeal your ban",
        appealBody: "If you think this was a mistake, message the moderators in the Polycord Discord server and include your reference number.",
        appealUnavailable: "The appeal link is currently unavailable. Keep a copy of your reference number.",
        openDiscord: "Open Discord server"
    },
    Recovery: {
        missingTitle: "Page not found",
        missingDescription: "The page may have moved or been deleted, or the URL may be incorrect.",
        errorTitle: "Something went wrong",
        errorDescription: "We couldn\u2019t load this page.",
        retry: "Try again",
        home: "Return to Discovery"
    },
    Metadata: {
        titleTemplate: "Polycord | %s",
        description: "Find language exchange partners on Discord. Filter profiles by the languages you speak or want to practice.",
        previewAlt: "The Polycord logo peeking over language exchange profile cards"
    },
    PageTitle: {
        discovery: "Polycord | Find language exchange partners on Discord",
        profile: "Profile",
        saved: "Saved",
        settings: "Settings",
        inbox: "Inbox",
        onboarding: "Create profile",
        moderation: "Moderation",
        analytics: "Analytics",
        terms: "Terms of Service",
        privacy: "Privacy Policy",
        guidelines: "Community Guidelines",
        advertise: "Advertise",
        notFound: "Page not found"
    },
    PageDescription: {
        terms: "What you agree to when you use Polycord.",
        privacy: "What data we collect, how we use it, and what you can control.",
        guidelines: "Rules for interacting safely with other members.",
        advertise: "Polycord is where people find language exchange partners on Discord. Sponsored spots are available on Discovery."
    },
    DatePicker: {
        previousMonth: "Previous month",
        nextMonth: "Next month",
        selectDay: "Select day",
        today: "Today",
        cancel: "Cancel",
        apply: "Apply",
        busiestDay: "Busiest day",
        none: "None"
    },
    TimeField: {
        hour: "{label} hour",
        minute: "{label} minute",
        period: "Toggle {label} AM/PM",
        hourColumn: "Hour",
        minuteColumn: "Min",
        periodColumn: "AM/PM",
        cancel: "Cancel",
        done: "Done"
    },
    Tags: {
        browseAll: "Browse all tags",
        title: "Browse tags",
        allTags: "All tags",
        tagCount: "{count, plural, one {# tag} other {# tags}}",
        find: "Find a tag",
        popular: "Popular",
        categories: "Categories",
        az: "A\u2013Z",
        addedByPeople: "Added by people",
        related: "Related",
        noRelated: "No relevant tags. Wow so unique.",
        pairedWith: "Often paired with <b>{tags}</b>",
        findMore: "Find more tags",
        createHint: "Can\u2019t find yours? Type it above and press Enter to create it.",
        selectedLabel: "Selected",
        selectedCount: "{count} selected",
        clear: "Clear",
        added: "{count}/{limit} tags added",
        tags: "Tags",
        back: "Back",
        remove: "Remove {tag}",
        loading: "Loading tags...",
        error: "Couldn\u2019t load tags.",
        empty: "No tags found.",
        close: "Close",
        cancel: "Cancel",
        done: "Done"
    },
    Sheet: {
        search: "Search",
        noResults: "No matching options",
        close: "Close"
    }
};
// src/features/Profile/DiscordCard/data.ts
var tProfile = m2({
    locale: "en",
    messages: en_default,
    namespace: "Profile"
});
var tCard = m2({
    locale: "en",
    messages: en_default,
    namespace: "DiscordCard"
});
var ENGLISH_CARD_LABELS = {
    days: {
        any: tProfile("availabilityDayAny"),
        weekdays: tProfile("availabilityDayWeekdays"),
        weekends: tProfile("availabilityDayWeekends")
    },
    daysShort: {
        any: tCard("abbrAny"),
        weekdays: tCard("abbrWeekdays"),
        weekends: tCard("abbrWeekends")
    },
    anyTime: tProfile("availabilityAnyTime"),
    levels: {
        ["beginner" /* BEGINNER */]: tProfile("proficiencyOptionBeginner"),
        ["intermediate" /* INTERMEDIATE */]: tProfile("proficiencyOptionIntermediate"),
        ["advanced" /* ADVANCED */]: tProfile("proficiencyOptionAdvanced"),
        ["native-level" /* NATIVE_LEVEL */]: tProfile("proficiencyOptionNativeLevel")
    }
};
var LEVEL_STEPS = {
    ["beginner" /* BEGINNER */]: 1,
    ["intermediate" /* INTERMEDIATE */]: 2,
    ["advanced" /* ADVANCED */]: 3,
    ["native-level" /* NATIVE_LEVEL */]: 4
};
var isProficiency = (value) => value in LEVEL_STEPS;
var getInitials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part.charAt(0).toUpperCase()).join("");
var buildAvailability = (pattern, labels) => {
    const days = labels.days[pattern.days] ?? labels.days.any;
    const range = pattern.anyTime ? labels.anyTime : `${pattern.from}\u2013${pattern.to}`;
    return {
        days,
        range,
        text: pattern.anyTime && pattern.days === "any" ? labels.anyTime : `${days} ${pattern.anyTime ? `\xB7 ${labels.anyTime}` : range}`,
        short: `${days} ${range}`,
        abbr: `${labels.daysShort[pattern.days] ?? labels.daysShort.any} ${range}`
    };
};
var buildTarget = (row, locale, labels) => ({
    name: getLanguageName(row.language, locale),
    script: getNativeLanguageName(row.language),
    code: row.language.toUpperCase(),
    greeting: getLanguageGreeting(row.language),
    level: row.level && isProficiency(row.level) ? labels.levels[row.level] : "",
    steps: row.level && isProficiency(row.level) ? LEVEL_STEPS[row.level] : 0
});
var buildDiscordCardData = ({ name, handle, avatarUrl, primaryLanguage, targetLanguages, tags, availability, country, time, locale, labels }) => ({
    name,
    handle: handle ? `@${handle}` : "",
    avatarUrl,
    initials: getInitials(name),
    native: {
        name: primaryLanguage ? getLanguageName(primaryLanguage, locale) : "",
        script: primaryLanguage ? getNativeLanguageName(primaryLanguage) : "",
        code: primaryLanguage.toUpperCase(),
        greeting: primaryLanguage ? getLanguageGreeting(primaryLanguage) : ""
    },
    targets: targetLanguages.filter((row) => row.language).map((row) => buildTarget(row, locale, labels)),
    tags: tags.map((tag) => tagLabel(tag, locale)),
    availability: availability ? buildAvailability(availability, labels) : void 0,
    country: country ? countryOptions(locale).find((option) => option.value === country)?.label ?? country : "",
    time: time ?? ""
});
// src/features/Profile/DiscordCard/card.ts
var imageAvatar = (url) => url?.replace(/\.gif\?/, ".png?").replace(/size=\d+/, "size=512");
var discordCardOf = (layout, theme, profile, now) => ({
    layout,
    banner: theme.banner,
    accent: theme.accent,
    data: buildDiscordCardData({
        name: profile.displayName,
        handle: profile.discordUsername,
        avatarUrl: imageAvatar(profile.avatarUrl),
        primaryLanguage: profile.primaryLanguage,
        targetLanguages: profile.targetLanguages,
        tags: profile.tags,
        availability: profile.availability,
        country: profile.country,
        time: profile.timezone ? formatCurrentTime(profile.timezone, "24hr", "en", now) : void 0,
        locale: "en",
        labels: ENGLISH_CARD_LABELS
    })
});
var discordCardExtension = ({ layout, data }) => layout === "now-playing" || data.targets.length > 1 ? "gif" : "png";
// src/features/Profile/DiscordCard/image/render.tsx
import { ImageResponse } from "./og.js";
import sharp4 from "sharp";
import { measureLoad } from "./trace.js";
// src/features/Profile/DiscordCard/types.ts
var DISCORD_CARD_WIDTH = 934;
var DISCORD_CARD_HEIGHT = 320;
var DISCORD_CARD_CYCLE = 2800;
// src/features/Profile/DiscordCard/image/pixels.ts
var WIDTH = DISCORD_CARD_WIDTH;
var HEIGHT = DISCORD_CARD_HEIGHT;
var clamp = (value) => Math.min(1, Math.max(0, value));
var inkBottom = (pixels, left = 0, width = WIDTH) => {
    const last = pixels.findLastIndex((value, index) => {
        const x = (index >> 2) % WIDTH - left;
        return index % 4 === 3 && value > 127 && x >= 0 && x < width;
    });
    return Math.ceil((last + 1) / (4 * WIDTH));
};
var sameRow = (to, from, y2) => {
    const start = y2 * WIDTH * 4;
    const end = start + WIDTH * 4;
    return to.compare(from, start, end, start, end) === 0;
};
var changedBox = (to, from) => {
    const next = new Uint32Array(to.buffer, to.byteOffset, to.length / 4);
    const last = new Uint32Array(from.buffer, from.byteOffset, from.length / 4);
    const nextRows = Buffer.from(to.buffer, to.byteOffset, to.length);
    const lastRows = Buffer.from(from.buffer, from.byteOffset, from.length);
    let top = 0;
    while (top < HEIGHT && sameRow(nextRows, lastRows, top))
        top++;
    if (top === HEIGHT)
        return void 0;
    let bottom = HEIGHT - 1;
    while (sameRow(nextRows, lastRows, bottom))
        bottom--;
    let left = WIDTH;
    let right = -1;
    for (let y2 = top; y2 <= bottom; y2++) {
        const row = y2 * WIDTH;
        for (let x = 0; x < left; x++)
            if (next[row + x] !== last[row + x]) {
                left = x;
                break;
            }
        for (let x = WIDTH - 1; x > right; x--)
            if (next[row + x] !== last[row + x]) {
                right = x;
                break;
            }
    }
    return { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
};
var difference = (to, from) => {
    const box = changedBox(to, from) ?? { x: 0, y: 0, width: 0, height: 0 };
    const values = new Int16Array(box.width * box.height * 3);
    for (let y2 = 0, at = 0; y2 < box.height; y2++) {
        for (let x = 0; x < box.width; x++) {
            const index = ((box.y + y2) * WIDTH + box.x + x) * 4;
            for (let channel = 0; channel < 3; channel++, at++)
                values[at] = to[index + channel] - from[index + channel];
        }
    }
    return { ...box, values };
};
var addRows = (frame, { x, width, height, values }, top, weight) => {
    if (!weight)
        return;
    for (let row = Math.max(0, -top); row < height; row++) {
        if (top + row >= HEIGHT)
            return;
        let at = row * width * 3;
        let index = ((top + row) * WIDTH + x) * 4;
        for (let column = 0; column < width; column++, at += 3, index += 4) {
            if (!(values[at] | values[at + 1] | values[at + 2]))
                continue;
            frame[index] += values[at] * weight;
            frame[index + 1] += values[at + 1] * weight;
            frame[index + 2] += values[at + 2] * weight;
        }
    }
};
var addLayer = (frame, layer2, weight = 1, offset = 0) => {
    const shift = Math.floor(offset);
    const mix = offset - shift;
    addRows(frame, layer2, layer2.y + shift, weight * (1 - mix));
    addRows(frame, layer2, layer2.y + shift + 1, weight * mix);
};
var addColumns = (frame, { x, y: y2, width, height, values }, column) => {
    for (let at = 0; at < width; at++) {
        const [source, weight] = column(at);
        if (weight <= 0)
            continue;
        for (let row = 0; row < height; row++) {
            const index = ((y2 + row) * WIDTH + x + at) * 4;
            const from = (row * width + Math.min(width - 1, source)) * 3;
            for (let channel = 0; channel < 3; channel++)
                frame[index + channel] += values[from + channel] * weight;
        }
    }
};
var cropSprite = (sheet, sheetWidth, { x, y: y2, width, height }) => {
    const pixels = new Uint8ClampedArray(width * height * 4);
    for (let row = 0; row < height; row++) {
        const start = ((y2 + row) * sheetWidth + x) * 4;
        pixels.set(sheet.subarray(start, start + width * 4), row * width * 4);
    }
    return { width, height, pixels };
};
var color = new Float64Array(4);
var sample = ({ width, height, pixels }, x, y2) => {
    const left = Math.floor(x);
    const top = Math.floor(y2);
    color.fill(0);
    for (let corner = 0; corner < 4; corner++) {
        const column = left + (corner & 1);
        const row = top + (corner >> 1);
        if (column < 0 || row < 0 || column >= width || row >= height)
            continue;
        const index = (row * width + column) * 4;
        const alpha = pixels[index + 3] / 255 * (1 - Math.abs(x - column)) * (1 - Math.abs(y2 - row));
        if (!alpha)
            continue;
        color[0] += pixels[index] * alpha;
        color[1] += pixels[index + 1] * alpha;
        color[2] += pixels[index + 2] * alpha;
        color[3] += alpha;
    }
    return color;
};
var drawSprite = (frame, sprite, x, y2) => {
    for (let row = Math.floor(y2); row < y2 + sprite.height; row++) {
        if (row < 0 || row >= HEIGHT)
            continue;
        for (let column = Math.floor(x); column < x + sprite.width; column++) {
            if (column < 0 || column >= WIDTH)
                continue;
            const color2 = sample(sprite, column - x, row - y2);
            const alpha = color2[3];
            if (!alpha)
                continue;
            const index = (row * WIDTH + column) * 4;
            frame[index] = frame[index] * (1 - alpha) + color2[0];
            frame[index + 1] = frame[index + 1] * (1 - alpha) + color2[1];
            frame[index + 2] = frame[index + 2] * (1 - alpha) + color2[2];
        }
    }
};
var rotateDisc = (frame, source, centerX, centerY, radius, degrees) => {
    const radians = degrees * Math.PI / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const below = WIDTH * 4;
    for (let y2 = centerY - radius; y2 < centerY + radius; y2++) {
        for (let x = centerX - radius; x < centerX + radius; x++) {
            const dx = x + 0.5 - centerX;
            const dy = y2 + 0.5 - centerY;
            if (dx * dx + dy * dy > radius * radius)
                continue;
            const u2 = centerX + dx * cos + dy * sin - 0.5;
            const v = centerY - dx * sin + dy * cos - 0.5;
            const left = Math.floor(u2);
            const top = Math.floor(v);
            const right = u2 - left;
            const down = v - top;
            const from = (top * WIDTH + left) * 4;
            const index = (y2 * WIDTH + x) * 4;
            for (let channel = 0; channel < 3; channel++) {
                const at = from + channel;
                const upper = source[at] + (source[at + 4] - source[at]) * right;
                const lower = source[at + below] + (source[at + below + 4] - source[at + below]) * right;
                frame[index + channel] = upper + (lower - upper) * down;
            }
        }
    }
};
// src/features/Profile/DiscordCard/image/animation.ts
var FADE = 500;
var SLIDE = 600;
var SETTLED = 1800;
var bezier = (x1, y1, x2, y2) => {
    const curve = (a2, b, at) => 3 * (1 - at) ** 2 * at * a2 + 3 * (1 - at) * at ** 2 * b + at ** 3;
    return (progress) => {
        if (progress <= 0)
            return 0;
        if (progress >= 1)
            return 1;
        let low = 0;
        let high = 1;
        for (let step2 = 0; step2 < 20; step2++) {
            const middle = (low + high) / 2;
            if (curve(x1, x2, middle) < progress)
                low = middle;
            else
                high = middle;
        }
        return curve(y1, y2, low);
    };
};
var ease = bezier(0.25, 0.1, 0.25, 1);
var rise = bezier(0.2, 0.8, 0.2, 1);
var beatAt = (time, count) => {
    const position = time + SETTLED;
    const step2 = Math.floor(position / DISCORD_CARD_CYCLE);
    return {
        time,
        active: step2 % count,
        previous: (step2 + count - 1) % count,
        elapsed: count > 1 ? position % DISCORD_CARD_CYCLE : DISCORD_CARD_CYCLE
    };
};
var states = (count) => [...Array(count).keys()];
var eachActive = (stage, make) => Promise.all(states(stage.count).map((active) => (stage.actives ?? [active]).includes(active) ? make(active) : void 0));
var resting = (paint) => {
    const stills = /* @__PURE__ */ new Map();
    return (beat) => {
        if (beat.elapsed < SETTLED)
            return paint(beat);
        const still = stills.get(beat.active) ?? paint(beat);
        stills.set(beat.active, still);
        return still;
    };
};
var layer = async (stage, motion, shot = {}, ground = shot) => difference(await stage.shot({ ...shot, show: [motion], lite: true }), await stage.shot({ ...ground, lite: true }));
var slides = async (stage, em, { name = "cycle", data, varies = false } = {}) => {
    const layers = await eachActive(stage, (active) => layer(stage, name, { data, active }, { data, active: varies ? active : 0 }));
    const from = (stage.count === 2 ? -0.4 : 0.4) * em;
    return (frame, { active, previous, elapsed }) => {
        const fade = ease(elapsed / FADE);
        const slide = rise(clamp(elapsed / SLIDE));
        addLayer(frame, layers[active], fade, from * (1 - slide));
        if (previous !== active)
            addLayer(frame, layers[previous], 1 - fade, -0.4 * em * slide);
    };
};
var shifts = async (stage) => {
    const ground = await stage.shot({ lite: true });
    return eachActive(stage, async (active) => difference(await stage.shot({ active, lite: true }), ground));
};
var cycling = (em, { varies = false } = {}) => async (stage) => {
    const base = await stage.shot();
    const slide = await slides(stage, em, { varies });
    const moved = varies ? await shifts(stage) : void 0;
    return {
        paint: (beat) => {
            const frame = base.slice();
            if (moved)
                addLayer(frame, moved[beat.active]);
            slide(frame, beat);
            return frame;
        }
    };
};
var WIDTH2 = DISCORD_CARD_WIDTH;
var HEIGHT2 = DISCORD_CARD_HEIGHT;
var FULL = { x: 0, y: 0, width: WIDTH2, height: HEIGHT2 };
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
var SOLID_RADIUS = 2;
var SOLID_SHARE = 3e-3;
var CLEAR = 32768;
var step = (value) => Math.min(252, Math.max(4, Math.round((value - 4) / 8) * 8 + 4));
var solidColors = (frame) => {
    const pixels = new Uint32Array(frame.buffer, frame.byteOffset, WIDTH2 * HEIGHT2);
    const counts2 = /* @__PURE__ */ new Map();
    for (let y2 = SOLID_RADIUS; y2 < HEIGHT2 - SOLID_RADIUS; y2++) {
        for (let x = SOLID_RADIUS; x < WIDTH2 - SOLID_RADIUS; x++) {
            const color2 = pixels[y2 * WIDTH2 + x];
            if (color2 >>> 24 !== 255)
                continue;
            let solid = true;
            for (let dy = -SOLID_RADIUS; solid && dy <= SOLID_RADIUS; dy++)
                for (let dx = -SOLID_RADIUS; solid && dx <= SOLID_RADIUS; dx++)
                    solid = pixels[(y2 + dy) * WIDTH2 + x + dx] === color2;
            if (solid)
                counts2.set(color2, (counts2.get(color2) ?? 0) + 1);
        }
    }
    return [...counts2].filter(([, count]) => count >= SOLID_SHARE * WIDTH2 * HEIGHT2).map(([color2]) => color2);
};
var levels = (frame) => {
    const solid = solidColors(frame);
    const table = new Uint8Array(3 * 16 * 256);
    for (let channel = 0; channel < 3; channel++) {
        const anchors = [
            ... /* @__PURE__ */new Set([
                0,
                ...solid.map((color2) => color2 >>> 8 * channel & 255),
                255
            ])
        ].sort((a2, b) => a2 - b).map((value) => [value, value % 255 ? step(value) : value]);
        for (let at = 0; at < anchors.length - 1; at++) {
            const [from, start] = anchors[at];
            const [to, end] = anchors[at + 1];
            for (let value = from; value <= to; value++) {
                const curved = start + (end - start) * (value - from) / (to - from);
                for (let threshold = 0; threshold < 16; threshold++)
                    table[(channel * 16 + threshold) * 256 + value] = Math.min(31, Math.max(0, Math.floor((curved - 4) / 8 + (BAYER[threshold] + 0.5) / 16)));
            }
        }
    }
    return table;
};
var snap = (frame, table, shown, { x, y: y2, width, height }) => {
    const keys = new Uint16Array(width * height);
    for (let row = 0, at = 0; row < height; row++) {
        for (let column = 0; column < width; column++, at++) {
            const position = (y2 + row) * WIDTH2 + x + column;
            const index = position * 4;
            const threshold = (y2 + row & 3) << 2 | x + column & 3;
            const key = frame[index + 3] < 128 ? CLEAR : table[threshold * 256 + frame[index]] << 10 | table[(16 + threshold) * 256 + frame[index + 1]] << 5 | table[(32 + threshold) * 256 + frame[index + 2]];
            keys[at] = key === shown[position] ? CLEAR : key;
            shown[position] = key;
        }
    }
    return keys;
};
var channelOf = (key, channel) => key >> 10 - 5 * channel & 31;
var spread = (keys) => {
    let widest2 = { channel: 0, range: 0 };
    for (let channel = 0; channel < 3; channel++) {
        let low = 31;
        let high = 0;
        for (const key of keys) {
            const value = channelOf(key, channel);
            if (value < low)
                low = value;
            if (value > high)
                high = value;
        }
        if (high - low > widest2.range)
            widest2 = { channel, range: high - low };
    }
    return { keys, ...widest2 };
};
var counts = new Uint32Array(1 << 16);
var medianCut = (colors, slots) => {
    const boxes = [spread(colors)];
    while (boxes.length < slots) {
        const widest2 = boxes.reduce((best, box, at) => box.range > boxes[best].range ? at : best, 0);
        const { keys, channel, range } = boxes[widest2];
        if (!range)
            break;
        keys.sort((a2, b) => channelOf(a2, channel) - channelOf(b, channel));
        const total = keys.reduce((sum, key) => sum + counts[key], 0);
        let cut = 1;
        for (let half = counts[keys[0]]; half < total / 2; half += counts[keys[cut++]])
            ;
        cut = Math.min(cut, keys.length - 1);
        boxes.splice(widest2, 1, spread(keys.slice(0, cut)), spread(keys.slice(cut)));
    }
    return boxes.map(({ keys }) => keys);
};
var palette = (keys) => {
    const colors = [];
    let clear = false;
    for (const key of keys) {
        if (key === CLEAR)
            clear = true;
        else if (counts[key]++ === 0)
            colors.push(key);
    }
    const groups = colors.length + Number(clear) > 256 ? medianCut(colors, 256 - Number(clear)) : colors.map((key) => [key]);
    const lookup = new Uint8Array(1 << 16);
    const entries = groups.map((group, index) => {
        let weight = 0;
        const sums = [0, 0, 0];
        for (const key of group) {
            weight += counts[key];
            for (let channel = 0; channel < 3; channel++)
                sums[channel] += channelOf(key, channel) * counts[key];
            lookup[key] = index;
        }
        return sums.map((sum) => Math.round(sum / weight) * 8 + 4);
    });
    for (const key of colors)
        counts[key] = 0;
    if (clear) {
        lookup[CLEAR] = entries.length;
        entries.push([0, 0, 0]);
    }
    return { entries, lookup, clear };
};
var codes = new Int32Array(4096 << 8);
var stamps = new Int32Array(4096 << 8);
var generation = 0;
var compress = (indices, minimum) => {
    const clear = 1 << minimum;
    const bytes = new Uint8Array(indices.length * 2 + 16);
    let length = 0;
    let buffer = 0;
    let filled = 0;
    let size = minimum + 1;
    let next = clear + 2;
    const write = (code) => {
        buffer |= code << filled;
        filled += size;
        for (; filled >= 8; filled -= 8, buffer >>>= 8)
            bytes[length++] = buffer;
    };
    const reset = () => {
        generation++;
        size = minimum + 1;
        next = clear + 2;
    };
    write(clear);
    reset();
    let prefix = indices[0];
    for (let at2 = 1; at2 < indices.length; at2++) {
        const key = prefix << 8 | indices[at2];
        if (stamps[key] === generation) {
            prefix = codes[key];
            continue;
        }
        write(prefix);
        if (next === 4096) {
            write(clear);
            reset();
        }
        else {
            if (next >= 1 << size)
                size++;
            stamps[key] = generation;
            codes[key] = next++;
        }
        prefix = indices[at2];
    }
    write(prefix);
    write(clear + 1);
    if (filled)
        bytes[length++] = buffer;
    const blocks = new Uint8Array(length + Math.ceil(length / 255) + 1);
    let at = 0;
    for (let start = 0; start < length; start += 255) {
        const block = bytes.subarray(start, Math.min(length, start + 255));
        blocks[at++] = block.length;
        blocks.set(block, at);
        at += block.length;
    }
    return blocks;
};
var word = (value) => [value & 255, value >> 8];
var image = (keys, box) => {
    const { entries, lookup, clear } = palette(keys);
    const bits = Math.max(1, Math.ceil(Math.log2(entries.length)));
    const indices = new Uint8Array(keys.length);
    for (let at = 0; at < keys.length; at++)
        indices[at] = lookup[keys[at]];
    const colors = new Uint8Array(3 << bits);
    colors.set(entries.flat());
    return {
        clear: clear ? entries.length - 1 : -1,
        bytes: Buffer.concat([
            Uint8Array.from([
                44,
                ...word(box.x),
                ...word(box.y),
                ...word(box.width),
                ...word(box.height),
                128 | bits - 1
            ]),
            colors,
            Uint8Array.from([Math.max(2, bits)]),
            compress(indices, Math.max(2, bits))
        ])
    };
};
var control = (clear, delay) => Uint8Array.from([
    33,
    249,
    4,
    4 | Number(clear >= 0),
    ...delay,
    Math.max(0, clear),
    0
]);
var DOT = { x: 0, y: 0, width: 1, height: 1 };
var BASE_PARTS = [0, 1, 2, 3].map((part) => `base-${part}.bin`);
var encodeFrames = (count, paint, delay, from = 0, to = count) => {
    const first = paint(0);
    const table = levels(first);
    const shown = new Uint16Array(WIDTH2 * HEIGHT2).fill(CLEAR);
    let previous = from ? paint(from - 1) : first;
    if (from)
        snap(previous, table, shown, FULL);
    let time = 0;
    for (let index = 0; index < from; index++)
        time += delay(index);
    const frames = [];
    for (let index = from; index < to; time += delay(index++)) {
        const next = paint(index);
        const box = index === from ? index ? changedBox(next, previous) ?? DOT : FULL : next !== previous && changedBox(next, previous);
        previous = next;
        if (box)
            frames.push({ ...image(snap(next, table, shown, box), box), time });
    }
    const centiseconds = (ms) => Math.round(ms / 10);
    return Buffer.concat(frames.flatMap(({ bytes, clear, time: start }, at) => [
        control(clear, word(centiseconds(frames[at + 1]?.time ?? time) - centiseconds(start))),
        bytes
    ]));
};
var joinFrames = (parts) => Buffer.concat([
    Buffer.from("GIF89a", "ascii"),
    Uint8Array.from([...word(WIDTH2), ...word(HEIGHT2), 0, 0, 0]),
    Uint8Array.from([
        33,
        255,
        11,
        ...Buffer.from("NETSCAPE2.0", "ascii"),
        3,
        1,
        0,
        0,
        0
    ]),
    ...parts,
    Uint8Array.from([59])
]);
var FIRST_CONTROL = 13 + 19;
// src/features/Profile/DiscordCard/image/render.tsx
import { loadChineseFonts, loadFigtree, loadMono, loadZen } from "./fonts.js";
// src/features/Profile/DiscordCard/image/measure.ts
var readFont = (buffer) => {
    const view = new DataView(buffer);
    const tables = /* @__PURE__ */ new Map();
    for (let index = 0; index < view.getUint16(4); index++) {
        const record = 12 + index * 16;
        const tag = String.fromCharCode(...[0, 1, 2, 3].map((byte) => view.getUint8(record + byte)));
        tables.set(tag, view.getUint32(record + 8));
    }
    const table = (tag) => tables.get(tag) ?? 0;
    const cmap = table("cmap");
    const subtables = [...Array(view.getUint16(cmap + 2)).keys()].map((index) => cmap + view.getUint32(cmap + 8 + index * 8));
    const format12 = subtables.find((offset) => view.getUint16(offset) === 12);
    const format4 = subtables.find((offset) => view.getUint16(offset) === 4);
    const glyph = (code) => {
        if (format12 !== void 0) {
            for (let group = 0; group < view.getUint32(format12 + 12); group++) {
                const at = format12 + 16 + group * 12;
                const start = view.getUint32(at);
                if (code >= start && code <= view.getUint32(at + 4))
                    return view.getUint32(at + 8) + code - start;
            }
            return 0;
        }
        if (format4 === void 0)
            return 0;
        const segments = view.getUint16(format4 + 6) / 2;
        const ends = format4 + 14;
        const starts = ends + segments * 2 + 2;
        const deltas = starts + segments * 2;
        const ranges = deltas + segments * 2;
        for (let segment = 0; segment < segments; segment++) {
            if (code > view.getUint16(ends + segment * 2))
                continue;
            const start = view.getUint16(starts + segment * 2);
            if (code < start)
                return 0;
            const delta = view.getInt16(deltas + segment * 2);
            const range = view.getUint16(ranges + segment * 2);
            if (!range)
                return code + delta & 65535;
            const found = view.getUint16(ranges + segment * 2 + range + (code - start) * 2);
            return found ? found + delta & 65535 : 0;
        }
        return 0;
    };
    return { view, table, glyph };
};
var readMetrics = (buffer) => {
    const { view, table, glyph } = readFont(buffer);
    const metricCount = view.getUint16(table("hhea") + 34);
    return {
        unitsPerEm: view.getUint16(table("head") + 18),
        advance: (code) => {
            const index = glyph(code);
            if (!index)
                return null;
            return view.getUint16(table("hmtx") + Math.min(index, metricCount - 1) * 4);
        }
    };
};
var isWide = (code) => code >= 4352 && code <= 4607 || code >= 11904 && code <= 42191 || code >= 44032 && code <= 55215 || code >= 63744 && code <= 64255 || code >= 65280 && code <= 65376;
var LIST = /( · | (?=\+\d+$))/;
var createMeasure = (fonts, widths = /* @__PURE__ */ new Map()) => {
    const metrics = new Map(fonts.filter((font) => font.name === "Figtree" && font.style === "normal").map((font) => [font.weight, readMetrics(font.data)]));
    const languageMetrics = new Map(fonts.filter(({ name }) => name !== "Figtree" && name !== "Mono").map(({ name, data }) => [name, readMetrics(data)]));
    const measure = (text, style) => {
        const parts = text.split(LIST);
        if (parts.some((part) => part !== text && widths.has(part)))
            return parts.reduce((sum, part) => sum + measure(part, style), 0);
        const { size, weight = 400, spacing = 0, mono, family } = style;
        const shaped = widths.get(text);
        if (shaped !== void 0)
            return shaped * size;
        const font = mono ? void 0 : family ? languageMetrics.get(family) : metrics.get(weight) ?? metrics.get(400);
        let units = 0;
        for (const char of text) {
            const code = char.codePointAt(0) ?? 0;
            const advance = font?.advance(code);
            units += advance != null && font ? advance / font.unitsPerEm : isWide(code) ? 1 : 0.6;
        }
        return units * size + spacing * size * [...text].length;
    };
    return measure;
};
var fitSize = (measure, text, style, max) => {
    const natural = measure(text, style);
    return natural > max ? style.size * max / natural : style.size;
};
var fitTags = (measure, tags, style, max) => {
    for (let shown = tags.length; shown > 0; shown--) {
        const more = shown < tags.length ? ` +${tags.length - shown}` : "";
        const text = `${tags.slice(0, shown).join(" \xB7 ")}${more}`;
        if (measure(text, style) <= max)
            return text;
    }
    return tags.length ? `+${tags.length}` : "";
};
// src/features/Profile/DiscordCard/image/parts.tsx
var import_jsx_runtime = __toESM(require_jsx_runtime());
var ICONS = {
    schedule: "M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zM12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z",
    location: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z",
    flight: "M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z",
    wifi: "m1 9 2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8 3 3 3-3a4.237 4.237 0 0 0-6 0zm-4-4 2 2a7.074 7.074 0 0 1 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"
};
var Icon = ({ path, size, color: color2 }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
    "aria-hidden": "true",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color2,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: path })
});
var Avatar = ({ data, size, fontSize, style }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 9999,
        background: "#4a90c4",
        color: "#fff",
        fontSize,
        fontWeight: 700,
        overflow: "hidden",
        ...style
    },
    children: data.avatarUrl ? (
    // biome-ignore lint/performance/noImgElement: Satori renders plain img elements
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: data.avatarUrl, width: size, height: size, alt: "" })) : data.initials
});
var Brand = ({ color: color2, size, style }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
    style: {
        color: color2,
        fontSize: size,
        fontWeight: 800,
        letterSpacing: "-0.01em",
        lineHeight: 1,
        whiteSpace: "nowrap",
        ...style
    },
    children: "Polycord.net"
});
var Kicker = ({ children, palette: palette2, style }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
    style: {
        fontSize: 13,
        fontWeight: 700,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: palette2.subtle,
        ...style
    },
    children
});
var Row = ({ icon, palette: palette2, size = 18, iconSize = 24, children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        height: iconSize + 3,
        fontSize: size,
        color: palette2.soft
    },
    children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { path: icon, size: iconSize, color: palette2.primary }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { display: "flex", whiteSpace: "pre" }, children })
    ]
});
var Strong = ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { color: "#fff", fontWeight: 600 }, children });
var ScheduleRow = ({ data, palette: palette2, size, iconSize }) => data.availability ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
    icon: ICONS.schedule,
    palette: palette2,
    size,
    iconSize,
    children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strong, { children: data.availability.days }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: ` ${data.availability.range}` })
    ]
}) : null;
var Clock = ({ time }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { flexShrink: 0, whiteSpace: "nowrap" }, children: time });
var ClockLine = ({ parts, time }) => {
    const text = parts.filter(Boolean).join(" \xB7 ");
    if (!time)
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: text });
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { display: "flex", whiteSpace: "pre" }, children: [
            text ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: `${text} \xB7 ` }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { time })
        ] });
};
var clockLineWidth = (parts, time, measure, style) => {
    return measure([...parts, time].filter(Boolean).join(" \xB7 "), style);
};
var LocationRow = ({ data, palette: palette2, size = 18, iconSize, label = "" }) => data.country || data.time ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Row, {
    icon: ICONS.location,
    palette: palette2,
    size,
    iconSize,
    children: [
        data.country ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Strong, { children: data.country }) : null,
        data.country && data.time ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " \xB7 " }) : null,
        data.time && label ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }) : null,
        data.time ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { time: data.time }) : null
    ]
}) : null;
var Chips = ({ tags, palette: palette2, measure, max, small = false, background, color: color2, style }) => {
    if (!tags.length)
        return null;
    const size = small ? 13 : 15;
    const padding = small ? 10 : 12;
    const gap = small ? 6 : 8;
    const chip = (text) => measure(text, { size, weight: 500 }) + padding * 2 + 3;
    const widths = tags.map(chip);
    let shown = tags.length;
    while (shown > 1 && widths.slice(0, shown).reduce((sum, width) => sum + width + gap, 0) + (shown < tags.length ? chip(`+${tags.length - shown}`) : -gap) > max)
        shown -= 1;
    const items = tags.slice(0, shown);
    const more = shown < tags.length ? `+${tags.length - shown}` : "";
    if (more)
        items.push(more);
    const room = max - (more ? chip(more) + gap : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        style: {
            display: "flex",
            gap,
            maxWidth: max,
            overflow: "hidden",
            ...style
        },
        children: items.map((tag, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
            style: {
                display: "flex",
                alignItems: "center",
                height: small ? 26 : 32,
                padding: `0 ${padding}px`,
                borderRadius: 9999,
                border: `1.5px solid ${palette2.dark}`,
                background: background ?? "transparent",
                fontSize: size,
                fontWeight: 500,
                color: color2 ?? palette2.light,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                flexShrink: index === items.length - 1 && shown < tags.length ? 0 : 1,
                minWidth: 0,
                maxWidth: room
            },
            children: tag
        }, tag))
    });
};
var Segments = ({ steps, palette: palette2, width, height = 12, off = palette2.darker, continuous = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", gap: 6, width, height }, children: [0, 1, 2, 3].map((segment) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        style: {
            flex: 1,
            borderRadius: 9999,
            background: segment < steps ? palette2.fill : off,
            ...continuous && {
                backgroundSize: `${width}px ${height}px`,
                backgroundPosition: `${-segment * ((width + 6) / 4)}px 0`
            }
        }
    }, segment)) });
// src/features/Profile/DiscordCard/image/scripts.ts
var ARABIC = new RegExp("\\p{Script_Extensions=Arabic}", "u");
var SCRIPTS = {
    Arabic: ARABIC,
    Armenian: new RegExp("\\p{Script=Armenian}", "u"),
    Bengali: new RegExp("\\p{Script=Bengali}", "u"),
    "Canadian Aboriginal": new RegExp("\\p{Script=Canadian_Aboriginal}", "u"),
    Devanagari: new RegExp("\\p{Script=Devanagari}", "u"),
    Ethiopic: new RegExp("\\p{Script=Ethiopic}", "u"),
    Georgian: new RegExp("\\p{Script=Georgian}", "u"),
    Gujarati: new RegExp("\\p{Script=Gujarati}", "u"),
    Gurmukhi: new RegExp("\\p{Script=Gurmukhi}", "u"),
    Hebrew: new RegExp("\\p{Script=Hebrew}", "u"),
    Kannada: new RegExp("\\p{Script=Kannada}", "u"),
    Khmer: new RegExp("\\p{Script=Khmer}", "u"),
    Lao: new RegExp("\\p{Script=Lao}", "u"),
    Malayalam: new RegExp("\\p{Script=Malayalam}", "u"),
    Myanmar: new RegExp("\\p{Script=Myanmar}", "u"),
    Oriya: new RegExp("\\p{Script=Oriya}", "u"),
    Sinhala: new RegExp("\\p{Script=Sinhala}", "u"),
    Tamil: new RegExp("\\p{Script=Tamil}", "u"),
    Telugu: new RegExp("\\p{Script=Telugu}", "u"),
    Thaana: new RegExp("\\p{Script=Thaana}", "u"),
    Thai: new RegExp("\\p{Script=Thai}", "u"),
    Tibetan: new RegExp("\\p{Script=Tibetan}", "u"),
    Yi: new RegExp("\\p{Script=Yi}", "u")
};
var patterns = Object.entries(SCRIPTS);
var combined = (entries) => new RegExp(entries.map(([, pattern]) => pattern.source).join("|"), "u");
var SHAPED_TEXT = combined(patterns);
var BUNDLED_SCRIPT_TEXT = combined(patterns.filter(([script]) => script !== "Arabic"));
var scriptsIn = (text) => patterns.filter(([, pattern]) => pattern.test(text)).map(([script]) => script);
var chineseFonts = /* @__PURE__ */ new Map([
    ["ZH", "Noto Sans SC"],
    ["YUE", "Noto Sans HK"]
]);
var languageFont = (code) => chineseFonts.get(code) ?? "Zen";
var cardText = (data) => [
    data.name,
    data.initials,
    data.handle,
    data.country,
    ...data.tags,
    ...[data.native, ...data.targets].flatMap(({ name, script, greeting }) => [
        name,
        script,
        greeting
    ])
];
// src/features/Profile/DiscordCard/image/layouts/bleed.tsx
var import_jsx_runtime2 = __toESM(require_jsx_runtime());
var TOP_OFFSET = 0.19;
var DESCENT_LINE = 0.174;
var DESCENT_GAP = 13;
var LABEL_LEFT = 40;
var LABEL_CLEARANCE = 9;
var MAX_EXTENT = 210;
var BASE = 210;
var fitLines = (measure, text) => {
    const style = { size: BASE, spacing: -0.04 };
    const words = text.split(" ");
    const split = words.slice(1).map((_, index) => [
        words.slice(0, index + 1).join(" "),
        words.slice(index + 1).join(" ")
    ]).map((pair) => ({
        pair,
        width: Math.max(...pair.map((line) => measure(line, style)))
    })).sort((a2, b) => a2.width - b.width)[0];
    const single = fitSize(measure, text, style, 640);
    const double = split ? Math.min(BASE, 640 * BASE / split.width, 170 / (2 - TOP_OFFSET)) : 0;
    const lines = double > single && split ? split.pair : [text];
    const size = double > single ? double : single;
    return { lines, size };
};
var BleedName = ({ data, palette: palette2, measure, scale = 1 }) => {
    const { lines, size } = fitLines(measure, data.native.script);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", {
        style: {
            display: "flex",
            flexDirection: "column",
            position: "absolute",
            left: -10,
            top: -TOP_OFFSET * size * scale,
            fontFamily: languageFont(data.native.code),
            fontWeight: 700,
            fontSize: size * scale,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            whiteSpace: "nowrap",
            color: palette2.primary
        },
        children: lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: line }, line))
    });
};
var BleedImage = ({ data, active, ink = () => 0, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const { lines, size } = fitLines(measure, data.native.script);
    const label = t3("nativeWith", { language: data.native.name });
    const covered = ink(LABEL_LEFT, Math.ceil(measure(label.toUpperCase(), { size: 13, weight: 700, spacing: 0.12 })));
    const overhang = ink() - (lines.length - DESCENT_LINE) * size;
    const extent = Math.max((lines.length - TOP_OFFSET) * size + (overhang > 0 ? overhang + DESCENT_GAP : 0), covered + LABEL_CLEARANCE);
    const scale = Math.min(1, MAX_EXTENT / extent);
    const bottom = extent * scale;
    const learn = 306 - bottom;
    const fit2 = (text) => fitSize(measure, text, { size: learn, weight: 900, spacing: -0.04 }, 600);
    const tallest = Math.max(0, ...data.targets.map((item) => fit2(item.name)));
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            width: 934,
            height: 320,
            borderRadius: 24,
            background: palette2.deep,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BleedName, {
                data,
                palette: palette2,
                measure,
                scale
            }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Kicker, {
                palette: palette2,
                style: { position: "absolute", left: LABEL_LEFT, top: bottom - 8 },
                children: label
            }),
            target ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", {
                "data-motion": "cycle",
                style: {
                    display: "flex",
                    flexDirection: "column",
                    position: "absolute",
                    left: 36,
                    bottom: -Math.min(34, learn / 4),
                    height: tallest + 15.6
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Kicker, { palette: palette2, style: { paddingLeft: 4 }, children: t3("learningLevel", { level: target.level }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {
                        style: {
                            fontSize: fit2(target.name),
                            fontWeight: 900,
                            lineHeight: 1,
                            letterSpacing: "-0.04em",
                            color: palette2.deep,
                            WebkitTextStrokeWidth: 4,
                            WebkitTextStrokeColor: palette2.primary,
                            whiteSpace: "nowrap"
                        },
                        children: target.name
                    })
                ]
            }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    position: "absolute",
                    right: 36,
                    top: 24,
                    bottom: 58,
                    width: 240
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Avatar, {
                        data,
                        size: 72,
                        fontSize: 26,
                        style: { marginBottom: 10 }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {
                        style: {
                            maxWidth: 240,
                            fontSize: 26,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {
                        style: {
                            maxWidth: 240,
                            fontSize: 16,
                            color: palette2.soft,
                            marginTop: 2,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.handle
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 240,
                        small: true,
                        style: { justifyContent: "flex-end", marginTop: 8 }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            marginTop: "auto",
                            fontSize: 15,
                            lineHeight: 1.5,
                            color: palette2.soft
                        },
                        children: [
                            data.availability ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: data.availability.text }) : null,
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(ClockLine, { parts: [data.country], time: data.time })
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(Brand, {
                color: "#fff",
                size: 12,
                style: { position: "absolute", right: 36, bottom: 12 }
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/characterSelect.tsx
var import_jsx_runtime3 = __toESM(require_jsx_runtime());
var RIGHT = 550;
var PAGE = 3;
var STEP = 134;
var MOVE = 450;
var LEFT = 352;
var MARGIN = { x: 10, y: 20 };
var glide = bezier(0.7, 0, 0.2, 1.3);
var topHeight = (tags) => tags.length ? 52 : 50;
var slot = (index) => STEP * (index % PAGE + 1);
var Cursor = ({ palette: palette2, label, style }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", {
    "data-motion": "cursor",
    style: {
        display: "flex",
        justifyContent: "center",
        position: "absolute",
        width: 122,
        height: 104,
        borderRadius: 12,
        boxShadow: `0 0 0 3px ${palette2.primary}, 0 0 0 7px ${palette2.deep}`,
        ...style
    },
    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
        style: {
            position: "absolute",
            top: -15,
            padding: "1px 8px",
            borderRadius: 3,
            background: palette2.fill,
            color: palette2.ink,
            fontSize: 12,
            fontWeight: 900,
            fontStyle: "italic"
        },
        children: label
    })
});
var characterSelectMotion = async (stage) => {
    const base = await stage.shot();
    const slide = await slides(stage, 16, { varies: true });
    const moved = await shifts(stage);
    const size = { width: 142, height: 135 };
    const sheet = await stage.sheet(
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", position: "relative", ...size }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Cursor, {
            palette: stage.palette,
            label: stage.t("player"),
            style: { left: MARGIN.x, top: MARGIN.y }
        }) }), size.width, size.height);
    const cursor = cropSprite(sheet, size.width, { x: 0, y: 0, ...size });
    const top = 26 + topHeight(stage.data.tags) + 22;
    return {
        paint: (beat) => {
            const frame = base.slice();
            addLayer(frame, moved[beat.active]);
            slide(frame, beat);
            const from = slot(beat.previous);
            const x = from + (slot(beat.active) - from) * glide(beat.elapsed / MOVE);
            drawSprite(frame, cursor, LEFT + x - MARGIN.x, top - MARGIN.y);
            return frame;
        }
    };
};
var Tile = ({ background, label, labelColor, children }) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
    style: {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: 122,
        height: 104,
        padding: "12px 14px",
        borderRadius: 12,
        background
    },
    children: [
        children,
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
            style: {
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: labelColor
            },
            children: label
        })
    ]
});
var CharacterSelectImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const page = Math.floor(active / PAGE) * PAGE;
    const id = Math.min(210, Math.max(measure(data.name.toUpperCase(), { size: 28, weight: 900 }), measure(data.handle, { size: 14 })));
    const word2 = target?.name.toUpperCase() ?? "";
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
        style: {
            display: "flex",
            width: 934,
            height: 320,
            borderRadius: 24,
            overflow: "hidden",
            background: palette2.deep
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    width: 320,
                    height: 320,
                    background: "#4a90c4",
                    overflow: "hidden"
                },
                children: [
                    data.avatarUrl ? (
                    // biome-ignore lint/performance/noImgElement: Satori renders plain img elements
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", {
                        src: data.avatarUrl,
                        width: 320,
                        height: 320,
                        alt: "",
                        style: { objectFit: "cover" }
                    })) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                        style: {
                            fontSize: 150,
                            fontWeight: 900,
                            letterSpacing: "-0.04em",
                            lineHeight: 1
                        },
                        children: data.initials
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Brand, {
                        color: palette2.ink,
                        size: 15,
                        style: { position: "absolute", left: 18, bottom: 14 }
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    width: 614,
                    padding: "26px 32px"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            height: topHeight(data.tags),
                            gap: 12,
                            fontSize: 14,
                            lineHeight: 1.45,
                            color: palette2.subtle
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    flexShrink: 0,
                                    maxWidth: 210
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                        style: {
                                            fontSize: 28,
                                            fontWeight: 900,
                                            fontStyle: "italic",
                                            textTransform: "uppercase",
                                            lineHeight: 1.05,
                                            color: "#fff",
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.name
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                        style: {
                                            fontSize: 14,
                                            color: palette2.soft,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.handle
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end",
                                    gap: 6,
                                    minWidth: 0
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Chips, {
                                        tags: data.tags,
                                        palette: palette2,
                                        measure,
                                        max: RIGHT - 12 - id,
                                        small: true
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(ClockLine, {
                                        parts: [data.availability?.text, data.country],
                                        time: data.time
                                    })
                                ]
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                        style: {
                            display: "flex",
                            position: "relative",
                            gap: 12,
                            marginTop: 22
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tile, {
                                background: palette2.fill,
                                label: t3("homeNative"),
                                labelColor: palette2.ink2,
                                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                    style: {
                                        fontFamily: languageFont(data.native.code),
                                        fontWeight: 700,
                                        fontSize: fitSize(measure, data.native.script, { size: 30 }, 94),
                                        lineHeight: 1,
                                        color: palette2.ink,
                                        whiteSpace: "nowrap"
                                    },
                                    children: data.native.script
                                })
                            }),
                            data.targets.slice(page, page + PAGE).map((item) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Tile, {
                                background: "#1e2328",
                                label: item.name,
                                labelColor: palette2.soft,
                                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                    style: {
                                        fontSize: 34,
                                        fontWeight: 900,
                                        fontStyle: "italic",
                                        lineHeight: 1
                                    },
                                    children: item.code
                                })
                            }, item.code)),
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Cursor, {
                                palette: palette2,
                                label: t3("player"),
                                style: { left: slot(active), top: 0 }
                            })
                        ]
                    }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                        "data-motion": "cycle",
                        style: {
                            display: "flex",
                            alignItems: "flex-end",
                            gap: 22,
                            marginTop: "auto"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                style: {
                                    fontSize: fitSize(measure, word2, { size: 46, weight: 900, spacing: -0.01 }, 360),
                                    fontWeight: 900,
                                    fontStyle: "italic",
                                    letterSpacing: "-0.01em",
                                    lineHeight: 1,
                                    whiteSpace: "nowrap"
                                },
                                children: word2
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 6,
                                    paddingBottom: 4
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: palette2.soft,
                                            textTransform: "uppercase"
                                        },
                                        children: t3("levelShort", { level: target.level })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(Segments, {
                                        steps: target.steps,
                                        palette: palette2,
                                        width: 140,
                                        height: 10,
                                        off: "#2b3138",
                                        continuous: true
                                    })
                                ]
                            })
                        ]
                    }) : null
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/classic.tsx
var import_jsx_runtime4 = __toESM(require_jsx_runtime());
var RIGHT_COLUMN = 387.6;
var ClassicImage = (props) => {
    const { data, active, palette: palette2, measure, t: t3 } = props;
    const target = data.targets[active];
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            width: 934,
            height: 320,
            borderRadius: 28,
            background: palette2.surface,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", {
                style: {
                    display: "flex",
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 934,
                    height: 96,
                    background: palette2.fill
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Brand, {
                    color: palette2.ink,
                    size: 20,
                    style: { position: "absolute", right: 28, top: 26 }
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Avatar, {
                data,
                size: 120,
                fontSize: 42,
                style: {
                    position: "absolute",
                    left: 40,
                    top: 40,
                    boxShadow: `0 0 0 8px ${palette2.surface}`
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
                style: {
                    display: "flex",
                    position: "absolute",
                    left: 40,
                    right: 40,
                    top: 172,
                    bottom: 26,
                    gap: 40
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            width: 426.4,
                            minWidth: 0
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", {
                                style: {
                                    fontSize: 36,
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis"
                                },
                                children: data.name
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: 18, color: palette2.soft, marginTop: 2 }, children: data.handle }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", gap: 10, marginTop: 14 }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            height: 38,
                                            padding: "0 14px",
                                            borderRadius: 9999,
                                            background: palette2.fill,
                                            color: palette2.ink,
                                            fontSize: 17,
                                            fontWeight: 600,
                                            minWidth: 0,
                                            flexShrink: 1,
                                            whiteSpace: "nowrap"
                                        },
                                        children: [
                                            data.native.script !== data.native.name ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { fontFamily: languageFont(data.native.code) }, children: data.native.script }) : null,
                                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { overflow: "hidden", textOverflow: "ellipsis" }, children: data.native.name })
                                        ]
                                    }),
                                    target ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            height: 38,
                                            padding: "0 14px",
                                            borderRadius: 9999,
                                            background: palette2.darker,
                                            color: palette2.light,
                                            fontSize: 17,
                                            fontWeight: 600,
                                            flexShrink: 0,
                                            whiteSpace: "nowrap"
                                        },
                                        children: /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
                                            "data-motion": "cycle",
                                            style: { display: "flex", alignItems: "center", gap: 8 },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: target.name }),
                                                target.level ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", {
                                                    style: { fontSize: 15, fontWeight: 500, opacity: 0.8 },
                                                    children: `\xB7 ${target.level}`
                                                }) : null
                                            ]
                                        })
                                    }) : null
                                ] })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 12,
                            width: RIGHT_COLUMN,
                            minWidth: 0
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(ScheduleRow, { ...props }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(LocationRow, { ...props, label: t3("currently", { time: "" }) }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Chips, {
                                tags: data.tags,
                                palette: palette2,
                                measure,
                                max: RIGHT_COLUMN
                            })
                        ]
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/diagonal.tsx
var import_jsx_runtime5 = __toESM(require_jsx_runtime());
var DiagonalImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const fit2 = (name) => fitSize(measure, name, { size: 60, weight: 900, spacing: -0.03 }, 330);
    const tallest = Math.max(0, ...data.targets.map(({ name }) => fit2(name)));
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            width: 934,
            height: 320,
            borderRadius: 24,
            background: palette2.surface,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", {
                style: {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 541.72,
                    height: 320,
                    background: palette2.fill
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("svg", {
                "aria-hidden": "true",
                width: 544,
                height: 320,
                viewBox: "0 0 544 320",
                style: { position: "absolute", left: 0, top: 0 },
                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("polygon", {
                    points: "541.72,0 544,0 544,320 392.28,320",
                    fill: palette2.surface
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    position: "absolute",
                    left: 40,
                    top: 34,
                    maxWidth: 380,
                    color: palette2.ink
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Brand, { color: palette2.ink, size: 14, style: { marginBottom: 6 } }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                        style: {
                            fontSize: 30,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                        style: {
                            fontSize: 16,
                            color: palette2.ink2,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.handle
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    position: "absolute",
                    left: 40,
                    bottom: 30,
                    color: palette2.ink
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Kicker, { palette: palette2, style: { color: palette2.ink2 }, children: t3("nativeWith", { language: data.native.name }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                        style: {
                            fontFamily: languageFont(data.native.code),
                            fontWeight: 700,
                            fontSize: fitSize(measure, data.native.script, { size: 64 }, 320),
                            lineHeight: 1.05,
                            marginTop: 4,
                            whiteSpace: "nowrap"
                        },
                        children: data.native.script
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Avatar, {
                data,
                size: 130,
                fontSize: 44,
                style: {
                    position: "absolute",
                    left: 402,
                    top: 95,
                    boxShadow: `0 0 0 8px ${palette2.surface}`
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    position: "absolute",
                    right: 40,
                    top: 36,
                    maxWidth: 342,
                    fontSize: 15,
                    lineHeight: 1.5,
                    color: palette2.soft
                },
                children: [
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: data.availability.text }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ClockLine, { parts: [data.country], time: data.time }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 342,
                        small: true,
                        background: palette2.surface,
                        style: { justifyContent: "flex-end", marginTop: 10 }
                    })
                ]
            }),
            target ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    position: "absolute",
                    right: 40,
                    bottom: 30
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Kicker, { palette: palette2, children: t3("learning") }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                        "data-motion": "cycle",
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-end",
                            height: tallest * 1.05 + 28.4
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                style: {
                                    fontSize: fit2(target.name),
                                    fontWeight: 900,
                                    letterSpacing: "-0.03em",
                                    lineHeight: 1.05,
                                    marginTop: 4,
                                    whiteSpace: "nowrap"
                                },
                                children: target.name
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontSize: 17, color: palette2.soft, marginTop: 4 }, children: target.level })
                        ]
                    })
                ]
            }) : null
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/exchangePass.tsx
var import_jsx_runtime6 = __toESM(require_jsx_runtime());
var MAIN = 622;
var SHAPE = "M20,0 H676 A18,18 0 0 0 712,0 H914 A20,20 0 0 1 934,20 V300 A20,20 0 0 1 914,320 H712 A18,18 0 0 0 676,320 H20 A20,20 0 0 1 0,300 V20 A20,20 0 0 1 20,0 Z";
var BARS = [
    [0, 3],
    [6, 1],
    [11, 4]
];
var Field = ({ label, palette: palette2, width, children }) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 9, width }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Kicker, { palette: palette2, style: { fontSize: 12 }, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
            style: {
                fontSize: 18,
                fontWeight: 600,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis"
            },
            children
        })
    ] });
var route = (item) => [item.name, item.level].filter(Boolean).join(" \xB7 ");
var ExchangePassImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const destination = Math.ceil(Math.max(0, ...data.targets.flatMap((item) => [
        measure(item.code, { size: 72, weight: 900, spacing: -0.02 }),
        measure(route(item), { size: 16, weight: 500 })
    ])));
    const dots = {
        flex: 1,
        height: 2,
        backgroundImage: `linear-gradient(90deg, ${palette2.dark} 50%, transparent 50%)`,
        backgroundSize: "4px 2px"
    };
    const interests = fitTags(measure, data.tags, { size: 18, weight: 600 }, MAIN);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
        style: { display: "flex", position: "relative", width: 934, height: 320 },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", {
                "data-backdrop": true,
                "aria-hidden": "true",
                width: 934,
                height: 320,
                viewBox: "0 0 934 320",
                style: { position: "absolute", left: 0, top: 0 },
                children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: SHAPE, fill: palette2.surface })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    width: 694,
                    padding: "28px 36px",
                    borderRight: `2px dashed ${palette2.dark}`
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Brand, { color: "#fff", size: 16 }),
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Kicker, { palette: palette2, style: { fontSize: 18, fontWeight: 800 }, children: t3("passTitle") })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                            margin: "22px 0 24px"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", flexDirection: "column" }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
                                        style: {
                                            fontSize: 72,
                                            fontWeight: 900,
                                            lineHeight: 0.9,
                                            letterSpacing: "-0.02em"
                                        },
                                        children: data.native.code
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
                                        style: {
                                            fontSize: 16,
                                            fontWeight: 500,
                                            color: palette2.soft,
                                            marginTop: 8
                                        },
                                        children: t3("nativeSuffix", { language: data.native.name })
                                    })
                                ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                                style: { display: "flex", alignItems: "center", gap: 8, flex: 1 },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: dots }),
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { display: "flex", transform: "rotate(90deg)" }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Icon, { path: ICONS.flight, size: 30, color: palette2.primary }) }),
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: dots })
                                ]
                            }),
                            target ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                                "data-motion": "cycle",
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end",
                                    width: destination,
                                    color: palette2.primary,
                                    whiteSpace: "nowrap"
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
                                        style: {
                                            fontSize: 72,
                                            fontWeight: 900,
                                            lineHeight: 0.9,
                                            letterSpacing: "-0.02em"
                                        },
                                        children: target.code
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
                                        style: {
                                            fontSize: 16,
                                            fontWeight: 500,
                                            color: palette2.soft,
                                            marginTop: 8
                                        },
                                        children: route(target)
                                    })
                                ]
                            }) : null
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { style: { display: "flex", gap: 20, marginTop: "auto" }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: t3("passenger"), palette: palette2, width: 182.9, children: data.name }),
                            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: t3("handleLabel"), palette: palette2, width: 166.3, children: data.handle }),
                            data.availability ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: t3("freeTime"), palette: palette2, width: 232.8, children: data.availability.text }) : null
                        ] }),
                    data.tags.length ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { style: { display: "flex", marginTop: 19 }, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Field, { label: t3("interests"), palette: palette2, width: MAIN, children: interests }) }) : null
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 6,
                    width: 240,
                    padding: "28px 30px",
                    overflow: "hidden"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Avatar, {
                        data,
                        size: 92,
                        fontSize: 32,
                        style: { marginBottom: 10 }
                    }),
                    data.time ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", {
                        style: {
                            display: "flex",
                            fontSize: 44,
                            fontWeight: 800,
                            lineHeight: 1
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Clock, { time: data.time })
                    }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Kicker, { palette: palette2, style: { fontSize: 12 }, children: data.time ? t3("localTimeIn", { country: data.country }) : data.country }),
                    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("svg", {
                        "aria-hidden": "true",
                        width: 180,
                        height: 40,
                        viewBox: "0 0 180 40",
                        style: { marginTop: "auto", opacity: 0.8 },
                        children: [...Array(11).keys()].flatMap((period) => BARS.map(([x, width]) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("rect", {
                            x: period * 17 + x,
                            y: 0,
                            width,
                            height: 40,
                            fill: palette2.primary
                        }, `${period}-${x}`)))
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/greeting.tsx
var import_jsx_runtime7 = __toESM(require_jsx_runtime());
var Bubble = ({ label, greeting, code, style, labelColor, motion }) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { style: { display: "flex", padding: "14px 22px", ...style }, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", {
        "data-motion": motion,
        style: { display: "flex", flexDirection: "column", gap: 6 },
        children: [
            label,
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", {
                style: {
                    fontFamily: languageFont(code),
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: labelColor
                },
                children: greeting
            })
        ]
    }) });
var GreetingImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const learning = 44 + Math.max(0, ...data.targets.flatMap((item) => [
        measure(t3("learningWith", { language: item.name }).toUpperCase(), {
            size: 13,
            weight: 700,
            spacing: 0.12
        }),
        measure(item.greeting, { size: 34, family: languageFont(item.code) })
    ]));
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            width: 934,
            height: 320,
            borderRadius: 28,
            overflow: "hidden",
            background: palette2.surface
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    width: 300,
                    padding: 32,
                    background: palette2.deep,
                    borderRight: `1px solid ${palette2.dark}`
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Avatar, {
                        data,
                        size: 96,
                        fontSize: 34,
                        style: { marginBottom: 10 }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", {
                        style: {
                            fontSize: 28,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", {
                        style: {
                            fontSize: 18,
                            color: palette2.soft,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.handle
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                            marginTop: "auto"
                        },
                        children: [
                            data.availability ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Row, {
                                icon: ICONS.schedule,
                                palette: palette2,
                                size: 17,
                                iconSize: 22,
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Strong, { children: data.availability.days }),
                                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: ` ${data.availability.range}` })
                                ]
                            }) : null,
                            data.country || data.time ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)(Row, {
                                icon: ICONS.location,
                                palette: palette2,
                                size: 17,
                                iconSize: 22,
                                children: [
                                    data.country ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Strong, { children: data.country }) : null,
                                    data.country && data.time ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: " \xB7 " }) : null,
                                    data.time ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Clock, { time: data.time }) : null
                                ]
                            }) : null
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 14,
                    width: 634,
                    padding: "24px 32px"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Bubble, {
                        label: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Kicker, { palette: palette2, style: { color: palette2.ink2 }, children: t3("nativeWith", { language: data.native.name }) }),
                        greeting: data.native.greeting,
                        code: data.native.code,
                        labelColor: palette2.ink,
                        style: {
                            alignSelf: "flex-start",
                            background: palette2.fill,
                            borderTopLeftRadius: 26,
                            borderTopRightRadius: 26,
                            borderBottomRightRadius: 26,
                            borderBottomLeftRadius: 8
                        }
                    }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Bubble, {
                        motion: "cycle",
                        label: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Kicker, { palette: palette2, children: t3("learningWith", { language: target.name }) }),
                        greeting: target.greeting,
                        code: target.code,
                        style: {
                            alignSelf: "flex-end",
                            minWidth: learning,
                            background: palette2.darker,
                            borderTopLeftRadius: 26,
                            borderTopRightRadius: 26,
                            borderBottomRightRadius: 8,
                            borderBottomLeftRadius: 26
                        }
                    }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 570,
                        small: true,
                        style: { alignSelf: "flex-end" }
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Brand, {
                color: "#fff",
                size: 14,
                style: { position: "absolute", right: 28, top: 14 }
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/metal.tsx
var import_jsx_runtime8 = __toESM(require_jsx_runtime());
var EMBOSSED = {
    color: "#c4ccd4",
    textShadow: "-1px -1px 0 rgba(255, 255, 255, 0.14), 1px 1px 0 #000, 2px 2px 2px rgba(0, 0, 0, 0.6)"
};
var MONO = {
    fontFamily: "Mono",
    fontWeight: 700,
    textTransform: "uppercase",
    whiteSpace: "nowrap"
};
var LABEL = "#6b747d";
var Label = ({ children, style }) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
    style: {
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.16em",
        lineHeight: 1.2,
        textTransform: "uppercase",
        color: LABEL,
        ...style
    },
    children
});
var metalMotion = async (stage) => {
    const base = await stage.shot();
    const name = await slides(stage, 38);
    const level = await slides(stage, 13, { name: "level" });
    return {
        paint: (beat) => {
            const frame = base.slice();
            name(frame, beat);
            level(frame, beat);
            return frame;
        }
    };
};
var MetalImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const groove = palette2.ink === "#fff" ? "rgba(255, 255, 255, 0.28)" : "rgba(17, 17, 17, 0.28)";
    const number = { size: 38, spacing: 0.12, mono: true };
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            width: 934,
            height: 320,
            borderRadius: 24,
            background: "#141619",
            boxShadow: "inset 0 0 0 1px rgba(255, 255, 255, 0.06)",
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
                style: {
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 934,
                    height: 320,
                    opacity: 0.06,
                    backgroundImage: `linear-gradient(115deg, transparent 52%, ${palette2.primary} 52%, ${palette2.primary} 64%, transparent 64%, transparent 68%, ${palette2.primary} 68%, ${palette2.primary} 70%, transparent 70%)`
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    position: "absolute",
                    left: 44,
                    right: 44,
                    top: 32
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                        "data-motion": "level",
                        style: {
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.2em",
                            textTransform: "uppercase",
                            color: "#8a949e"
                        },
                        children: target?.level ?? ""
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                        style: {
                            ...EMBOSSED,
                            fontSize: 17,
                            fontWeight: 800,
                            lineHeight: 1,
                            letterSpacing: "0.32em",
                            marginRight: "-0.32em"
                        },
                        children: "POLYCORD.NET"
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 110,
                    position: "absolute",
                    left: 44,
                    top: 136,
                    height: 48
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    position: "relative",
                                    width: 62,
                                    height: 48,
                                    borderRadius: 9,
                                    background: palette2.fill,
                                    overflow: "hidden"
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
                                        style: {
                                            position: "absolute",
                                            left: 0,
                                            right: 0,
                                            top: 15,
                                            height: 1.5,
                                            background: groove
                                        }
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
                                        style: {
                                            position: "absolute",
                                            left: 0,
                                            right: 0,
                                            top: 31,
                                            height: 1.5,
                                            background: groove
                                        }
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
                                        style: {
                                            position: "absolute",
                                            top: 0,
                                            bottom: 0,
                                            left: 21,
                                            width: 1.5,
                                            background: groove
                                        }
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", {
                                        style: {
                                            position: "absolute",
                                            top: 0,
                                            bottom: 0,
                                            left: 40,
                                            width: 1.5,
                                            background: groove
                                        }
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { display: "flex", transform: "rotate(90deg)" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Icon, { path: ICONS.wifi, size: 30, color: LABEL }) })
                        ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                        style: {
                            ...MONO,
                            display: "flex",
                            alignItems: "center",
                            gap: 22,
                            fontSize: 38,
                            lineHeight: 1,
                            letterSpacing: "0.12em"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                                style: {
                                    ...EMBOSSED,
                                    fontFamily: languageFont(data.native.code),
                                    fontSize: fitSize(measure, data.native.script, number, 200)
                                },
                                children: data.native.script
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("svg", { "aria-hidden": "true", width: 30, height: 12, viewBox: "0 0 30 12", children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("rect", { x: 0, y: 5, width: 30, height: 2, fill: LABEL }),
                                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("path", {
                                        d: "M22.6 0.4 L28.2 6 L22.6 11.6",
                                        stroke: LABEL,
                                        strokeWidth: 2,
                                        fill: "none"
                                    })
                                ] }),
                            target ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                                "data-motion": "cycle",
                                style: {
                                    ...EMBOSSED,
                                    fontSize: fitSize(measure, target.name.toLocaleUpperCase(), number, 330)
                                },
                                children: target.name.toLocaleUpperCase()
                            }) : null
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    position: "absolute",
                    left: 258,
                    top: 200,
                    maxWidth: 540,
                    overflow: "hidden",
                    whiteSpace: "nowrap"
                },
                children: [
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Label, { style: { flexShrink: 0 }, children: t3("available") }) : null,
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                        style: {
                            ...MONO,
                            ...EMBOSSED,
                            flexShrink: 0,
                            fontSize: 18,
                            letterSpacing: "0.1em"
                        },
                        children: data.availability.abbr
                    }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Label, {
                        style: {
                            display: "block",
                            marginLeft: 14,
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.country
                    }),
                    data.time ? /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                        style: {
                            ...MONO,
                            ...EMBOSSED,
                            flexShrink: 0,
                            fontSize: 18,
                            letterSpacing: "0.1em"
                        },
                        children: data.time
                    }) : null
                ]
            }),
            data.tags.length ? /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    position: "absolute",
                    left: 258,
                    top: 236
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Label, { children: t3("interests") }),
                    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                        style: {
                            ...MONO,
                            ...EMBOSSED,
                            fontSize: 15,
                            letterSpacing: "0.1em",
                            maxWidth: 400
                        },
                        children: fitTags(measure, data.tags.map((tag) => tag.toLocaleUpperCase()), { size: 15, spacing: 0.1, mono: true }, 400)
                    })
                ]
            }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", {
                style: {
                    ...MONO,
                    ...EMBOSSED,
                    position: "absolute",
                    left: 44,
                    bottom: 32,
                    maxWidth: 700,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    fontSize: 22,
                    letterSpacing: "0.14em"
                },
                children: data.name
            }),
            /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(Avatar, {
                data,
                size: 84,
                fontSize: 30,
                style: {
                    position: "absolute",
                    left: 817,
                    top: 208,
                    boxShadow: "0 0 0 1px rgba(255, 255, 255, 0.12)"
                }
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/mirror.tsx
var import_jsx_runtime9 = __toESM(require_jsx_runtime());
var MirrorImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const fit2 = (name) => fitSize(measure, name, { size: 60, weight: 900, spacing: -0.03 }, 300);
    const tallest = Math.max(0, ...data.targets.map(({ name }) => fit2(name)));
    const center = Math.min(260, Math.max(140, measure(data.name, { size: 26, weight: 800 }), measure(data.handle, { size: 16 })));
    const side = (934 - 96 - 72 - center) / 2;
    const footerStyle = { size: 15 };
    const footerWidth = (data.availability ? measure(data.availability.text, footerStyle) + 18 : 0) + (data.country || data.time ? clockLineWidth([data.country], data.time, measure, footerStyle) + 18 : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            alignItems: "center",
            gap: 36,
            width: 934,
            height: 320,
            padding: "0 48px 28px",
            borderRadius: 24,
            background: palette2.surface
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Brand, {
                color: "#fff",
                size: 14,
                style: { position: "absolute", left: 28, top: 20 }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    width: side
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Kicker, { palette: palette2, children: t3("speaks") }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", {
                        style: {
                            fontFamily: languageFont(data.native.code),
                            fontWeight: 700,
                            fontSize: fitSize(measure, data.native.script, { size: 72 }, 300),
                            lineHeight: 1.05,
                            color: palette2.primary,
                            marginTop: 6,
                            whiteSpace: "nowrap"
                        },
                        children: data.native.script
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { style: { fontSize: 17, color: palette2.soft, marginTop: 8 }, children: t3("nativeSuffix", { language: data.native.name }) })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    width: center
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Avatar, {
                        data,
                        size: 140,
                        fontSize: 48,
                        style: {
                            boxShadow: `0 0 0 6px ${palette2.surface}, 0 0 0 10px ${palette2.primary}`
                        }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", {
                        style: {
                            maxWidth: 260,
                            fontSize: 26,
                            fontWeight: 800,
                            marginTop: 20,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", {
                        style: {
                            maxWidth: 260,
                            fontSize: 16,
                            color: palette2.soft,
                            marginTop: 2,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.handle
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    width: side
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Kicker, { palette: palette2, children: t3("learning") }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
                        "data-motion": "cycle",
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "flex-start",
                            height: tallest * 1.1 + 34.4
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", {
                                style: {
                                    fontSize: fit2(target.name),
                                    fontWeight: 900,
                                    letterSpacing: "-0.03em",
                                    lineHeight: 1.1,
                                    marginTop: 6,
                                    whiteSpace: "nowrap"
                                },
                                children: target.name
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { style: { fontSize: 17, color: palette2.soft, marginTop: 8 }, children: target.level })
                        ]
                    }) : null
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", {
                style: {
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 18,
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 20,
                    fontSize: 15,
                    color: palette2.subtle
                },
                children: [
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { children: data.availability.text }) : null,
                    data.country || data.time ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ClockLine, { parts: [data.country], time: data.time }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 934 - footerWidth,
                        small: true
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/nowPlaying.tsx
var import_jsx_runtime10 = __toESM(require_jsx_runtime());
var RIGHT2 = 462;
var PAGE2 = 3;
var SPIN = 8e3;
var LONGEST = 28e3;
var FADE2 = 500;
var CENTER_X = 222;
var CENTER_Y = 160;
var RECORD = 128;
var AVATAR = 61;
var GROOVES = [...Array(42).keys()].map((ring) => 127 - ring * 3);
var MARKER_ORBIT = 92;
var MARKER_RADIUS = 3.6;
var MARKER_SIZE = 10;
var SHEEN = [
    { middle: 75, alpha: 0.07 },
    { middle: 255, alpha: 0.05 }
];
var GLOSS = Float32Array.from({ length: (RECORD * 2) ** 2 }, (_, at) => {
    const dx = at % (RECORD * 2) + 0.5 - RECORD;
    const dy = Math.floor(at / (RECORD * 2)) + 0.5 - RECORD;
    const angle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
    return SHEEN.reduce((sum, { middle, alpha }) => sum + alpha * clamp(1 - Math.abs(angle - middle) / 25), 0);
});
var shine = (frame, radius) => {
    for (let dy = -radius; dy < radius; dy++) {
        for (let dx = -radius; dx < radius; dx++) {
            if ((dx + 0.5) ** 2 + (dy + 0.5) ** 2 > radius * radius)
                continue;
            const strength = GLOSS[(dy + RECORD) * RECORD * 2 + dx + RECORD];
            if (!strength)
                continue;
            const index = ((CENTER_Y + dy) * DISCORD_CARD_WIDTH + CENTER_X + dx) * 4;
            for (let channel = 0; channel < 3; channel++)
                frame[index + channel] += (255 - frame[index + channel]) * strength;
        }
    }
};
var nowPlayingLoop = (count) => {
    if (count < 2)
        return SPIN;
    const cycle = count * DISCORD_CARD_CYCLE;
    const drift = (loop) => Math.abs(loop / Math.round(loop / SPIN) - SPIN);
    return states(Math.floor(LONGEST / cycle)).map((repeat) => cycle * (repeat + 1)).sort((a2, b) => drift(a2) - drift(b))[0];
};
var nowPlayingMotion = async (stage) => {
    const { count } = stage;
    const loop = nowPlayingLoop(count);
    const turns = Math.round(loop / SPIN);
    const record = await stage.shot();
    const base = record.slice();
    shine(base, RECORD);
    const page = (index) => Math.floor(index / PAGE2);
    const rows = await eachActive(stage, async (active) => {
        const previous = (active + count - 1) % count;
        return {
            settled: await layer(stage, "rows", { active }, {}),
            turning: count > 1 && page(previous) === page(active) ? await layer(stage, "rows", { active, lit: previous }, {}) : void 0
        };
    });
    const bar = await layer(stage, "bar");
    return {
        continuous: loop,
        paint: ({ time, active, elapsed }) => {
            const frame = base.slice();
            rotateDisc(frame, record, CENTER_X, CENTER_Y, AVATAR, 360 * turns * time / loop);
            shine(frame, AVATAR);
            const { settled, turning } = rows[active];
            const fade = turning ? ease(elapsed / FADE2) : 1;
            addLayer(frame, settled, fade);
            if (turning)
                addLayer(frame, turning, 1 - fade);
            const progress = elapsed / DISCORD_CARD_CYCLE;
            addColumns(frame, bar, (x) => [
                Math.floor((x + 0.5) / progress),
                clamp(progress * bar.width - x)
            ]);
            return frame;
        }
    };
};
var MARKER = {
    width: MARKER_SIZE,
    height: MARKER_SIZE,
    pixels: Uint8ClampedArray.from({ length: MARKER_SIZE ** 2 * 4 }, (_, at) => {
        const pixel = Math.floor(at / 4);
        const distance = Math.hypot(pixel % MARKER_SIZE + 0.5 - MARKER_SIZE / 2, Math.floor(pixel / MARKER_SIZE) + 0.5 - MARKER_SIZE / 2);
        return at % 4 === 3 ? 255 * clamp(MARKER_RADIUS + 0.5 - distance) : 228;
    })
};
var nowPlayingMarkerMotion = async (stage) => {
    const { count } = stage;
    const loop = nowPlayingLoop(count);
    const turns = Math.round(loop / SPIN);
    const base = (await stage.shot()).slice();
    shine(base, RECORD);
    const page = (index) => Math.floor(index / PAGE2);
    const rows = await eachActive(stage, async (active) => {
        const previous = (active + count - 1) % count;
        return {
            settled: await layer(stage, "rows", { active }, {}),
            turning: count > 1 && page(previous) === page(active) ? await layer(stage, "rows", { active, lit: previous }, {}) : void 0
        };
    });
    const bar = await layer(stage, "bar");
    return {
        continuous: loop,
        paint: ({ time, active, elapsed }) => {
            const frame = base.slice();
            const angle = 2 * Math.PI * turns * time / loop;
            drawSprite(frame, MARKER, CENTER_X + MARKER_ORBIT * Math.cos(angle) - MARKER_SIZE / 2, CENTER_Y + MARKER_ORBIT * Math.sin(angle) - MARKER_SIZE / 2);
            const { settled, turning } = rows[active];
            const fade = turning ? ease(elapsed / FADE2) : 1;
            addLayer(frame, settled, fade);
            if (turning)
                addLayer(frame, turning, 1 - fade);
            const progress = elapsed / DISCORD_CARD_CYCLE;
            addColumns(frame, bar, (x) => [
                Math.floor((x + 0.5) / progress),
                clamp(progress * bar.width - x)
            ]);
            return frame;
        }
    };
};
var Track = ({ code, children, level, color: color2, codeColor, bold = false }) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
    style: {
        display: "flex",
        alignItems: "center",
        height: 35,
        fontSize: 18,
        fontWeight: bold ? 700 : 400,
        color: color2
    },
    children: [
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
            style: {
                width: 40,
                flexShrink: 0,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: codeColor ?? color2
            },
            children: code
        }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
            style: {
                display: "flex",
                alignItems: "baseline",
                flex: 1,
                minWidth: 0,
                whiteSpace: "pre",
                overflow: "hidden"
            },
            children
        }),
        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { fontSize: 15 }, children: level })
    ]
});
var NowPlayingImage = ({ data, active, lit = active, palette: palette2, measure, t: t3 }) => {
    const page = Math.floor(active / PAGE2) * PAGE2;
    const schedule = data.availability ? measure(data.availability.text, { size: 14 }) + 12 : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
        style: {
            display: "flex",
            alignItems: "flex-start",
            gap: 20,
            width: 934,
            height: 320,
            padding: "32px 40px 32px 32px",
            borderRadius: 24,
            background: palette2.deep,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                style: {
                    display: "flex",
                    position: "relative",
                    width: 380,
                    height: 256
                },
                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
                    style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "absolute",
                        left: 62,
                        top: 0,
                        width: 256,
                        height: 256,
                        borderRadius: 9999,
                        background: "#101214",
                        boxShadow: "0 10px 28px rgba(0, 0, 0, 0.55)"
                    },
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("svg", {
                            "aria-hidden": "true",
                            width: 256,
                            height: 256,
                            viewBox: "0 0 256 256",
                            style: { position: "absolute", left: 0, top: 0 },
                            children: GROOVES.map((radius) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("circle", {
                                cx: 128,
                                cy: 128,
                                r: radius,
                                fill: "none",
                                stroke: "#1a1d20",
                                strokeWidth: 1
                            }, radius))
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Avatar, {
                            data,
                            size: 124,
                            fontSize: 44,
                            style: {
                                boxShadow: `0 0 0 5px #0a0b0c, 0 0 0 7px ${palette2.primary}`
                            }
                        })
                    ]
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    width: RIGHT2,
                    minWidth: 0
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Kicker, { palette: palette2, children: t3("nowPlaying") }),
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Brand, { color: "#fff", size: 13 })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
                        style: {
                            flexShrink: 0,
                            fontSize: 34,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            marginTop: 6,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
                        style: {
                            display: "flex",
                            flexShrink: 0,
                            fontSize: 16,
                            color: palette2.soft,
                            marginTop: 2,
                            overflow: "hidden"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ClockLine, { parts: [data.handle, data.country], time: data.time })
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            flexShrink: 0,
                            marginTop: 14
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(Track, { code: "A1", level: t3("native"), color: palette2.soft, children: [
                                    data.native.script !== data.native.name ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
                                        style: {
                                            fontFamily: languageFont(data.native.code),
                                            color: palette2.primary
                                        },
                                        children: `${data.native.script} `
                                    }) : null,
                                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: data.native.name })
                                ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                                "data-motion": "rows",
                                style: { display: "flex", flexDirection: "column" },
                                children: data.targets.slice(page, page + PAGE2).map((track, index) => /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Track, {
                                    code: `B${page + index + 1}`,
                                    level: track.level,
                                    color: page + index === lit ? "#fff" : palette2.subtle,
                                    codeColor: page + index === active ? palette2.primary : void 0,
                                    bold: page + index === active,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: track.name })
                                }, track.code))
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                            flexShrink: 0,
                            marginTop: "auto"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                                style: {
                                    display: "flex",
                                    height: 4,
                                    borderRadius: 2,
                                    background: palette2.darker,
                                    overflow: "hidden"
                                },
                                children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                                    "data-motion": "bar",
                                    style: { width: RIGHT2, height: 4, background: palette2.fill }
                                })
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 12 }, children: [
                                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", {
                                        style: {
                                            fontSize: 14,
                                            color: palette2.subtle,
                                            whiteSpace: "nowrap"
                                        },
                                        children: data.availability.text
                                    }) : null,
                                    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", {
                                        style: {
                                            display: "flex",
                                            flex: 1,
                                            justifyContent: data.availability ? "flex-end" : "flex-start",
                                            minWidth: 0
                                        },
                                        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Chips, {
                                            tags: data.tags,
                                            palette: palette2,
                                            measure,
                                            max: RIGHT2 - schedule,
                                            small: true,
                                            color: palette2.subtle
                                        })
                                    })
                                ] })
                        ]
                    })
                ]
            })
        ]
    });
};
// src/features/Discovery/cardTheme.ts
var FREE_ACCENT = "#7a8a99";
var CUSTOM_CARD_THEME_ID = "custom";
var DEFAULT_CUSTOM_GRADIENT = {
    from: "#5964f2",
    to: "#7883f5"
};
var FREE_CARD_COLORS = [
    { id: "sky", banner: "#c1d5e9" },
    { id: "pink", banner: "#f9a8cf" },
    { id: "slate", banner: "#46525f" }
];
var DEFAULT_CARD_COLOR = FREE_CARD_COLORS[0].id;
var getFreeCardTheme = (index) => ({
    banner: FREE_CARD_COLORS[index % FREE_CARD_COLORS.length].banner,
    accent: FREE_ACCENT
});
var findCardTheme = (id) => {
    const free = FREE_CARD_COLORS.find((color2) => color2.id === id);
    if (free)
        return { banner: free.banner, accent: FREE_ACCENT };
    const premium = PREMIUM_CARD_THEMES.find((color2) => color2.id === id);
    if (premium) {
        return {
            banner: premium.banner,
            tint: premium.tint,
            accent: premium.accent
        };
    }
    return void 0;
};
var isValidHex = (hex) => /^#[0-9a-f]{6}$/i.test(hex);
var hexToRgb = (hex) => {
    if (!isValidHex(hex))
        return null;
    const n2 = Number.parseInt(hex.slice(1), 16);
    return {
        r: n2 >> 16 & 255,
        g: n2 >> 8 & 255,
        b: n2 & 255
    };
};
var rgbToHex = ({ r: r2, g: g2, b }) => `#${[r2, g2, b].map((value) => Math.round(value).toString(16).padStart(2, "0")).join("")}`;
var blendHex = (from, to, amount = 0.45) => {
    const a2 = hexToRgb(from);
    const b = hexToRgb(to);
    if (!a2 || !b)
        return from;
    return rgbToHex({
        r: a2.r + (b.r - a2.r) * amount,
        g: a2.g + (b.g - a2.g) * amount,
        b: a2.b + (b.b - a2.b) * amount
    });
};
var srgbToLinear = (value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
};
var linearToSrgb = (value) => Math.min(255, Math.max(0, 255 * (value <= 31308e-7 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055)));
var hexToOklab = (hex) => {
    const { r: r2, g: g2, b } = hexToRgb(hex);
    const [red, green, blue] = [r2, g2, b].map(srgbToLinear);
    const l2 = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
    const m3 = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
    const s2 = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
    return {
        l: 0.2104542553 * l2 + 0.793617785 * m3 - 0.0040720468 * s2,
        a: 1.9779984951 * l2 - 2.428592205 * m3 + 0.4505937099 * s2,
        b: 0.0259040371 * l2 + 0.7827717662 * m3 - 0.808675766 * s2
    };
};
var oklabToHex = ({ l: l2, a: a2, b }) => {
    const long = (l2 + 0.3963377774 * a2 + 0.2158037573 * b) ** 3;
    const medium = (l2 - 0.1055613458 * a2 - 0.0638541728 * b) ** 3;
    const short = (l2 - 0.0894841775 * a2 - 1.291485548 * b) ** 3;
    return rgbToHex({
        r: linearToSrgb(4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short),
        g: linearToSrgb(-1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short),
        b: linearToSrgb(-0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short)
    });
};
var mixOklch = (from, to) => {
    const start = hexToOklab(from);
    const end = hexToOklab(to);
    const startChroma = Math.hypot(start.a, start.b);
    const endChroma = Math.hypot(end.a, end.b);
    const endHue = Math.atan2(end.b, end.a);
    const startHue = startChroma < 1e-4 ? endHue : Math.atan2(start.b, start.a);
    const hueTurn = endChroma < 1e-4 ? 0 : (endHue - startHue + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
    const steps = Math.max(1, Math.ceil(Math.hypot(end.l - start.l, end.a - start.a, end.b - start.b) / 0.08));
    return Array.from({ length: steps }, (_, index) => {
        const amount = (index + 1) / steps;
        const chroma = startChroma + (endChroma - startChroma) * amount;
        const hue = startHue + hueTurn * amount;
        return {
            amount,
            hex: amount === 1 ? to : oklabToHex({
                l: start.l + (end.l - start.l) * amount,
                a: chroma * Math.cos(hue),
                b: chroma * Math.sin(hue)
            })
        };
    });
};
var oklchGradient = (...stops) => {
    const [first, ...rest] = stops;
    const sampled = rest.flatMap(([hex, at], index) => {
        const [from, start] = stops[index];
        return mixOklch(from, hex).map(({ amount, hex: mixed }) => `${mixed} ${+(start + (at - start) * amount).toFixed(2)}%`);
    });
    return `linear-gradient(115deg, ${[`${first[0]} ${first[1]}%`, ...sampled].join(", ")})`;
};
var PREMIUM_CARD_THEMES = [
    {
        id: "indigo",
        banner: oklchGradient(["#3a45ef", 0], ["#5964f2", 55], ["#7883f5", 100]),
        tint: "rgba(89,100,242,0.07)",
        accent: "#5964f2"
    },
    {
        id: "gold",
        banner: oklchGradient(["#ec9f0a", 0], ["#f0b133", 60], ["#f4c35c", 100]),
        tint: "rgba(240,177,51,0.06)",
        accent: "#d4970a"
    },
    {
        id: "dusk",
        banner: oklchGradient(["#46525f", 0], ["#5964f2", 70], ["#7883f5", 100]),
        tint: "rgba(120,131,245,0.06)",
        accent: "#7883f5"
    },
    {
        id: "rose",
        banner: oklchGradient(["#f9a8cf", 0], ["#7883f5", 100]),
        tint: "rgba(249,168,207,0.05)",
        accent: "#c45b95"
    },
    {
        id: "blue",
        banner: "#5964f2",
        tint: "rgba(89,100,242,0.06)",
        accent: "#5964f2"
    }
];
var getCustomCardTheme = (gradient = DEFAULT_CUSTOM_GRADIENT) => ({
    banner: oklchGradient([gradient.from, 0], [gradient.to, 100]),
    tint: `${gradient.from}22`,
    accent: blendHex(gradient.from, gradient.to)
});
// src/features/Profile/DiscordCard/theme.ts
var SKY_BANNER = "#c1d5e9";
var luminance = (hex) => {
    const rgb = hexToRgb(hex);
    if (!rgb)
        return 0.5;
    return (0.2126 * rgb.r + 0.7152 * rgb.g + 0.0722 * rgb.b) / 255;
};
var discordCardVars = (banner, accent) => {
    if (banner === SKY_BANNER) {
        return {
            "--color-primary": SKY_BANNER,
            "--color-primary-light": "#d3e2f0",
            "--color-primary-lighter": "#e5eef7",
            "--color-primary-dark": "#46525f",
            "--color-primary-darker": "#252c33",
            "--cf": SKY_BANNER,
            "--ci": "#111",
            "--ci2": "#46525f"
        };
    }
    const flat = isValidHex(banner);
    const stops = flat ? [banner] : banner.match(/#[0-9a-f]{6}/gi) ?? [accent];
    const fillLuminance = stops.reduce((sum, hex) => sum + luminance(hex), 0) / stops.length;
    const base = flat ? banner : accent;
    const primary = luminance(base) < 0.3 ? blendHex(base, "#ffffff", 0.45) : base;
    const light = fillLuminance > 0.45;
    return {
        "--color-primary": primary,
        "--color-primary-light": blendHex(primary, "#ffffff", 0.3),
        "--color-primary-lighter": blendHex(primary, "#ffffff", 0.55),
        "--color-primary-dark": blendHex(primary, "#151516", 0.66),
        "--color-primary-darker": blendHex(primary, "#151516", 0.86),
        "--cf": banner,
        "--ci": light ? "#111" : "#fff",
        "--ci2": light ? blendHex(base, "#111111", 0.68) : blendHex(base, "#ffffff", 0.7)
    };
};
// src/features/Profile/DiscordCard/image/palette.ts
var cardPalette = (banner, accent) => {
    const vars = discordCardVars(banner, accent);
    return {
        fill: vars["--cf"],
        ink: vars["--ci"],
        ink2: vars["--ci2"],
        primary: vars["--color-primary"],
        light: vars["--color-primary-light"],
        lighter: vars["--color-primary-lighter"],
        dark: vars["--color-primary-dark"],
        darker: vars["--color-primary-darker"],
        surface: "#151516",
        deep: "#111111",
        soft: "#d1d5db",
        subtle: "#929aa7",
        line: "rgba(255, 255, 255, 0.1)"
    };
};
var withAlpha = (hex, alpha) => {
    const rgb = hexToRgb(hex);
    return rgb ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})` : hex;
};
// src/features/Profile/DiscordCard/image/layouts/orbit.tsx
var import_jsx_runtime11 = __toESM(require_jsx_runtime());
var CENTER_X2 = 744;
var CENTER_Y2 = 160;
var RADIUS = 150;
var RINGS = [200, 300, 420];
var SPIN2 = 1e3;
var SLOT = 80;
var easeInOutCubic = (progress) => progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
var Chip = ({ code, x, y: y2, native = false, palette: palette2, measure }) => {
    const width = measure(code, { size: 14, weight: 800, spacing: 0.06 }) + 25;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
        "data-motion": native ? void 0 : "chips",
        style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
            left: x - width / 2,
            top: y2 - 15,
            width,
            height: 30,
            borderRadius: 9999,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.06em",
            background: native ? palette2.fill : palette2.darker,
            color: native ? palette2.ink : palette2.light,
            border: `1.5px solid ${native ? palette2.primary : palette2.dark}`
        },
        children: code
    });
};
var orbitMotion = async (stage) => {
    const { data, count, palette: palette2, measure } = stage;
    const { targets } = data;
    const base = await stage.shot();
    const slide = await slides(stage, 16);
    const width = SLOT * count;
    const sheet = await stage.sheet(
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { display: "flex", position: "relative", width, height: 30 }, children: targets.map(({ code }, index) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Chip, {
            code,
            x: index * SLOT + SLOT / 2,
            y: 15,
            palette: palette2,
            measure
        }, code)) }), width, 30);
    const chips = targets.map((_, index) => cropSprite(sheet, width, {
        x: index * SLOT,
        y: 0,
        width: SLOT,
        height: 30
    }));
    return {
        paint: ({ active, ...beat }) => {
            const frame = base.slice();
            const spun = easeInOutCubic(clamp(beat.elapsed / SPIN2));
            const angle = beat.elapsed < DISCORD_CARD_CYCLE ? (active - 1 + spun) * -360 : 0;
            chips.forEach((chip, index) => {
                const radians = (180 + (index * 360 + angle) / count) * Math.PI / 180;
                drawSprite(frame, chip, CENTER_X2 + RADIUS * Math.cos(radians) - SLOT / 2, CENTER_Y2 + RADIUS * Math.sin(radians) - 15);
            });
            slide(frame, { active, ...beat });
            return frame;
        }
    };
};
var OrbitImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const count = data.targets.length;
    const fit2 = (name) => fitSize(measure, name, { size: 56, weight: 900, spacing: -0.03 }, 300);
    const sizes = data.targets.map(({ name }) => fit2(name));
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", {
        style: {
            display: "flex",
            flexDirection: "column",
            position: "relative",
            width: 934,
            height: 320,
            padding: "36px 40px 46px",
            borderRadius: 24,
            background: palette2.surface,
            overflow: "hidden"
        },
        children: [
            RINGS.map((size) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", {
                style: {
                    position: "absolute",
                    left: CENTER_X2 - size / 2,
                    top: CENTER_Y2 - size / 2,
                    width: size,
                    height: size,
                    borderRadius: 9999,
                    border: `1.5px solid ${withAlpha(palette2.primary, 0.16)}`
                }
            }, size)),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Avatar, {
                data,
                size: 150,
                fontSize: 50,
                style: {
                    position: "absolute",
                    left: CENTER_X2 - 75,
                    top: CENTER_Y2 - 75,
                    boxShadow: `0 0 0 8px ${palette2.surface}, 0 0 0 10px ${palette2.primary}`
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Chip, {
                code: data.native.code,
                x: CENTER_X2,
                y: CENTER_Y2 - 100,
                native: true,
                palette: palette2,
                measure
            }),
            data.targets.map((item, index) => {
                const radians = (180 + index * 360 / count) * Math.PI / 180;
                return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Chip, {
                    code: item.code,
                    x: CENTER_X2 + RADIUS * Math.cos(radians),
                    y: CENTER_Y2 + RADIUS * Math.sin(radians),
                    palette: palette2,
                    measure
                }, item.code);
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Brand, {
                color: "#fff",
                size: 11,
                style: { position: "absolute", left: 40, bottom: 14 }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { display: "flex", flexDirection: "column" }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                        style: {
                            maxWidth: 540,
                            fontSize: 30,
                            fontWeight: 800,
                            lineHeight: 1.1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                        style: {
                            display: "flex",
                            maxWidth: 540,
                            fontSize: 16,
                            color: palette2.soft,
                            marginTop: 4,
                            overflow: "hidden"
                        },
                        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(ClockLine, {
                            parts: [data.handle, data.availability?.text, data.country],
                            time: data.time
                        })
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: CENTER_X2 - RADIUS - 80,
                        small: true,
                        style: { marginTop: 12 }
                    })
                ] }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    marginTop: "auto"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { style: { display: "flex", alignItems: "baseline", gap: 16 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Kicker, { palette: palette2, style: { width: 92, flexShrink: 0 }, children: t3("native") }),
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                                style: {
                                    fontFamily: languageFont(data.native.code),
                                    fontWeight: 700,
                                    fontSize: fitSize(measure, data.native.script, { size: 64 }, 380),
                                    lineHeight: 1.05,
                                    color: palette2.primary,
                                    whiteSpace: "nowrap"
                                },
                                children: data.native.script
                            })
                        ] }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "flex-start",
                            gap: 16,
                            height: Math.max(...sizes) * 1.1
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Kicker, {
                                palette: palette2,
                                style: {
                                    width: 92,
                                    flexShrink: 0,
                                    marginTop: sizes[0] * 0.9 - 12.35
                                },
                                children: t3("learning")
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", {
                                "data-motion": "cycle",
                                style: { display: "flex", alignItems: "flex-end", gap: 12 },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                                        style: {
                                            fontSize: fit2(target.name),
                                            fontWeight: 900,
                                            letterSpacing: "-0.03em",
                                            lineHeight: 1.1,
                                            whiteSpace: "nowrap"
                                        },
                                        children: target.name
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                                        style: {
                                            fontSize: 17,
                                            color: palette2.soft,
                                            marginBottom: fit2(target.name) * 0.2 - 4.25
                                        },
                                        children: target.level
                                    })
                                ]
                            })
                        ]
                    }) : null
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/photo.tsx
var import_jsx_runtime12 = (
// biome-ignore lint/performance/noImgElement: Satori renders plain img elements
__toESM(require_jsx_runtime()));
var PhotoImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", {
        style: {
            display: "flex",
            width: 934,
            height: 320,
            borderRadius: 24,
            overflow: "hidden",
            background: palette2.surface
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 320,
                    height: 320,
                    background: "#4a90c4",
                    fontSize: 96,
                    fontWeight: 800
                },
                children: data.avatarUrl ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("img", {
                    src: data.avatarUrl,
                    width: 320,
                    height: 320,
                    alt: "",
                    style: { objectFit: "cover" }
                }) : data.initials
            }),
            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    position: "relative",
                    width: 614,
                    padding: "30px 40px"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Brand, {
                        color: "#fff",
                        size: 15,
                        style: { position: "absolute", right: 32, top: 28 }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                        style: {
                            fontSize: 42,
                            fontWeight: 800,
                            lineHeight: 1.05,
                            marginRight: 130,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.name
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                        style: {
                            fontSize: 18,
                            color: palette2.soft,
                            marginTop: 4,
                            marginRight: 130,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        },
                        children: data.handle
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 534,
                        small: true,
                        style: { marginTop: 12 }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 12,
                            marginTop: "auto"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Kicker, { palette: palette2, style: { width: 110 }, children: t3("speaks") }),
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", {
                                        style: {
                                            display: "flex",
                                            fontSize: 26,
                                            fontWeight: 700,
                                            whiteSpace: "pre"
                                        },
                                        children: [
                                            data.native.script !== data.native.name ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                                                style: {
                                                    fontFamily: languageFont(data.native.code),
                                                    color: palette2.primary
                                                },
                                                children: `${data.native.script} `
                                            }) : null,
                                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: data.native.name })
                                        ]
                                    })
                                ] }),
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(Kicker, { palette: palette2, style: { width: 110 }, children: t3("learning") }),
                                    target ? /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", {
                                        "data-motion": "cycle",
                                        style: {
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 8,
                                            fontSize: 26,
                                            fontWeight: 700
                                        },
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { children: target.name }),
                                            target.level ? /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                                                style: {
                                                    fontSize: 17,
                                                    fontWeight: 500,
                                                    color: palette2.soft
                                                },
                                                children: `\xB7 ${target.level}`
                                            }) : null
                                        ]
                                    }) : null
                                ] })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", {
                        style: {
                            display: "flex",
                            gap: 28,
                            marginTop: 20,
                            paddingTop: 16,
                            borderTop: `1px solid ${palette2.line}`
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(ScheduleRow, { data, palette: palette2, size: 16, iconSize: 20 }),
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LocationRow, { data, palette: palette2, size: 16, iconSize: 20 })
                        ]
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/rank.tsx
var import_jsx_runtime13 = __toESM(require_jsx_runtime());
var MAIN2 = 634;
var LEVEL = 118;
var GAP = 6;
var FILL = 320;
var Level = ({ children, color: color2, width = LEVEL, motion }) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", {
    "data-motion": motion,
    style: {
        display: "flex",
        justifyContent: "flex-end",
        width,
        fontSize: 16,
        color: color2
    },
    children
});
var rankMotion = async (stage) => {
    const { targets } = stage.data;
    const filled = (steps) => ({
        ...stage.data,
        targets: targets.map((target) => ({ ...target, steps }))
    });
    const empty = filled(0);
    const base = await stage.shot({ data: empty });
    const slide = await slides(stage, 18, { data: empty });
    const bar = difference(await stage.shot({ data: filled(4), lite: true }), await stage.shot({ data: empty, lite: true }));
    const segment = (bar.width - GAP * 3) / 4;
    return {
        paint: (beat) => {
            const frame = base.slice();
            slide(frame, beat);
            const from = targets[beat.previous]?.steps ?? 0;
            const to = targets[beat.active]?.steps ?? 0;
            const duration = FILL / Math.max(1, Math.abs(to - from));
            addColumns(frame, bar, (x) => {
                const index = Math.floor(x / (segment + GAP));
                const order = to >= from ? index - from : from - 1 - index;
                const progress = clamp((beat.elapsed - Math.max(0, order) * duration) / duration);
                const before = Number(index < from);
                const fill = before + (Number(index < to) - before) * progress;
                return [x, clamp(fill * segment - (x - index * (segment + GAP)))];
            });
            return frame;
        }
    };
};
var RankImage = (props) => {
    const { data, active, palette: palette2, measure, t: t3 } = props;
    const target = data.targets[active];
    const codes2 = Math.max(0, ...data.targets.map(({ code }) => measure(code, { size: 15, weight: 800, spacing: 0.06 }) + 20));
    const levels2 = Math.max(LEVEL, ...data.targets.map(({ level }) => measure(level, { size: 16 })));
    const schedule = data.availability ? 32 + measure(data.availability.short, { size: 16 }) : 0;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
        style: {
            display: "flex",
            position: "relative",
            alignItems: "center",
            gap: 36,
            width: 934,
            height: 320,
            padding: "0 40px",
            borderRadius: 24,
            background: palette2.deep,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", {
                style: {
                    position: "absolute",
                    right: -120,
                    top: -160,
                    width: 420,
                    height: 420,
                    borderRadius: 9999,
                    background: palette2.fill,
                    opacity: 0.06
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Avatar, {
                data,
                size: 184,
                fontSize: 60,
                style: {
                    boxShadow: `0 0 0 6px ${palette2.deep}, 0 0 0 11px ${palette2.primary}`
                }
            }),
            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    width: MAIN2,
                    minWidth: 0
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Brand, { color: "#fff", size: 13, style: { marginBottom: -4 } }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-end",
                            gap: 16
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "baseline",
                                    minWidth: 0,
                                    fontSize: 38,
                                    fontWeight: 800,
                                    lineHeight: 1,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden"
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { overflow: "hidden", textOverflow: "ellipsis" }, children: data.name }),
                                    data.handle ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", {
                                        style: {
                                            fontSize: 20,
                                            fontWeight: 500,
                                            color: palette2.soft,
                                            marginLeft: 10
                                        },
                                        children: data.handle
                                    }) : null
                                ]
                            }),
                            data.time ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "flex-end",
                                    flexShrink: 0
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", {
                                        style: {
                                            display: "flex",
                                            fontSize: 38,
                                            fontWeight: 800,
                                            lineHeight: 1
                                        },
                                        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Clock, { time: data.time })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontSize: 15, color: palette2.subtle }, children: t3("localTime", { country: data.country }) })
                                ]
                            }) : null
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 14,
                            fontSize: 18
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { style: { fontWeight: 600 }, children: data.native.name }),
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Level, { color: palette2.soft, children: t3("native") })
                        ]
                    }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            gap: 14,
                            fontSize: 18
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { display: "flex", width: codes2 }, children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", {
                                    "data-motion": "cycle",
                                    style: {
                                        display: "flex",
                                        alignItems: "center",
                                        height: 30,
                                        padding: "0 10px",
                                        borderRadius: 8,
                                        fontSize: 15,
                                        fontWeight: 800,
                                        letterSpacing: "0.06em",
                                        background: palette2.darker,
                                        color: palette2.light
                                    },
                                    children: target.code
                                }) }),
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Segments, {
                                steps: target.steps,
                                palette: palette2,
                                width: MAIN2 - 28 - codes2 - levels2,
                                continuous: true
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Level, { motion: "cycle", width: levels2, color: palette2.soft, children: target.level })
                        ]
                    }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            paddingTop: 16,
                            borderTop: `1px solid ${palette2.line}`
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Chips, {
                                tags: data.tags,
                                palette: palette2,
                                measure,
                                max: MAIN2 - schedule
                            }),
                            data.availability ? /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    fontSize: 16,
                                    color: palette2.soft,
                                    flexShrink: 0
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(Icon, { path: ICONS.schedule, size: 20, color: palette2.primary }),
                                    data.availability.short
                                ]
                            }) : null
                        ]
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/split.tsx
var import_jsx_runtime14 = __toESM(require_jsx_runtime());
var RIGHT3 = 514;
var SplitImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const fit2 = (name) => fitSize(measure, name, { size: 68, weight: 900, spacing: -0.03 }, 510);
    const tallest = Math.max(0, ...data.targets.map(({ name }) => fit2(name)));
    const who = Math.min(RIGHT3 * 0.6, Math.max(measure(data.name, { size: 26, weight: 800 }), measure(data.handle, { size: 17 })));
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
        style: {
            display: "flex",
            width: 934,
            height: 320,
            borderRadius: 28,
            overflow: "hidden",
            background: palette2.surface
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    width: 340,
                    padding: 32,
                    background: palette2.fill,
                    color: palette2.ink
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Brand, {
                        color: palette2.ink,
                        size: 18,
                        style: { alignSelf: "flex-start" }
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            marginTop: "auto"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Kicker, { palette: palette2, style: { color: palette2.ink2 }, children: t3("native") }),
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                style: {
                                    fontFamily: languageFont(data.native.code),
                                    fontWeight: 700,
                                    fontSize: fitSize(measure, data.native.script, { size: 80, spacing: -0.02 }, 276),
                                    lineHeight: 1,
                                    letterSpacing: "-0.02em",
                                    marginTop: 8,
                                    whiteSpace: "nowrap"
                                },
                                children: data.native.script
                            }),
                            data.native.script !== data.native.name ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { fontSize: 17, color: palette2.ink2, marginTop: 8 }, children: data.native.name }) : null
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    width: 594,
                    padding: "30px 40px",
                    minWidth: 0
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 16 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Avatar, { data, size: 56, fontSize: 22 }),
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    maxWidth: RIGHT3 * 0.6,
                                    minWidth: 0
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                        style: {
                                            fontSize: 26,
                                            fontWeight: 800,
                                            lineHeight: 1.1,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.name
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                        style: {
                                            fontSize: 17,
                                            color: palette2.soft,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.handle
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", {
                                style: {
                                    display: "flex",
                                    flex: 1,
                                    justifyContent: "flex-end",
                                    minWidth: 0
                                },
                                children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Chips, {
                                    tags: data.tags,
                                    palette: palette2,
                                    measure,
                                    max: RIGHT3 - 56 - 32 - who,
                                    small: true
                                })
                            })
                        ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                        style: {
                            display: "flex",
                            flexDirection: "column",
                            marginTop: "auto"
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Kicker, { palette: palette2, children: t3("learning") }),
                            target ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                                "data-motion": "cycle",
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    height: tallest + 36.4
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                        style: {
                                            fontSize: fit2(target.name),
                                            fontWeight: 900,
                                            lineHeight: 1,
                                            letterSpacing: "-0.03em",
                                            marginTop: 8,
                                            whiteSpace: "nowrap"
                                        },
                                        children: target.name
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { fontSize: 17, color: palette2.soft, marginTop: 8 }, children: target.level })
                                ]
                            }) : null
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", {
                        style: {
                            display: "flex",
                            gap: 28,
                            marginTop: 18,
                            paddingTop: 14,
                            borderTop: `1px solid ${palette2.line}`,
                            fontSize: 16,
                            color: palette2.soft,
                            whiteSpace: "pre"
                        },
                        children: [
                            data.availability ? /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { style: { display: "flex" }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { color: "#fff", fontWeight: 600 }, children: data.availability.days }),
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: ` ${data.availability.range}` })
                                ] }) : null,
                            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { style: { display: "flex" }, children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { style: { color: "#fff", fontWeight: 600 }, children: data.country }),
                                    data.time ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", { children: " \xB7 " }) : null,
                                    data.time ? /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Clock, { time: data.time }) : null
                                ] })
                        ]
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/splitFlap.tsx
var import_jsx_runtime15 = __toESM(require_jsx_runtime());
var MAX_WORD_LENGTH = 18;
var SMALL_WORD_LENGTH = 9;
var MEDIUM_WORD_LENGTH = 15;
var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var BASE_FLIPS = 4;
var FLIP_INTERVAL = 55;
var CELL_DELAY = 35;
var SIZES = {
    large: { width: 46, height: 64, font: 38, radius: 6, gap: 5 },
    small: { width: 28, height: 40, font: 22, radius: 4, gap: 3 },
    tiny: { width: 24, height: 34, font: 18, radius: 3, gap: 2 },
    clock: { width: 26, height: 36, font: 21, radius: 4, gap: 3 }
};
var clip = (word2) => word2.length > MAX_WORD_LENGTH ? `${word2.slice(0, MAX_WORD_LENGTH - 1)}\u2026` : word2;
var flapSize = (width) => {
    if (width > MEDIUM_WORD_LENGTH)
        return SIZES.tiny;
    return width > SMALL_WORD_LENGTH ? SIZES.small : SIZES.large;
};
var Cell = ({ char, size, color: color2 }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
    style: {
        display: "flex",
        position: "relative",
        alignItems: "center",
        justifyContent: "center",
        width: size.width,
        height: size.height,
        borderRadius: size.radius,
        background: "linear-gradient(180deg, #22272d 50%, #1a1e22 50%)",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "rgba(255, 255, 255, 0.04)",
        fontSize: size.font,
        fontWeight: 800,
        lineHeight: 1,
        color: color2
    },
    children: [
        char.trim() ? char : null,
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", {
            style: {
                position: "absolute",
                left: -1,
                right: -1,
                top: size.height / 2 - 2,
                height: 2,
                background: "#0a0b0c"
            }
        })
    ]
});
var Flaps = ({ word: word2, width, size, color: color2 = "#fff", motion }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", {
    "data-motion": motion,
    style: { display: "flex", alignItems: "center", gap: size.gap },
    children: [...word2.toLocaleUpperCase().padEnd(width, " ")].map((char, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: flap cells are positional
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Cell, { char, size, color: color2 }, index)))
});
var Line = ({ label, palette: palette2, children, style }) => /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "center", ...style }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Kicker, { palette: palette2, style: { width: 96, flexShrink: 0 }, children: label }),
        children
    ] });
var widest = (words) => Math.max(1, ...words.map((word2) => word2.length));
var splitFlapMotion = async (stage) => {
    const base = await stage.shot();
    const cells = await layer(stage, "flaps");
    const names = stage.data.targets.map((item) => clip(item.name));
    const rows = await Promise.all([names, stage.data.targets.map((item) => item.level)].map(async (words, row) => {
        const width = widest(words);
        const size = row ? SIZES.small : flapSize(width);
        const upper = words.map((word2) => word2.toLocaleUpperCase().padEnd(width, " "));
        const chars = [... /* @__PURE__ */new Set([...LETTERS, ...upper.join("")])];
        const step2 = size.width + size.gap;
        const sheetWidth = chars.length * step2;
        const sheet = await stage.sheet(
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Flaps, { word: chars.join(""), width: chars.length, size }), sheetWidth, size.height);
        return {
            words: upper,
            step: step2,
            top: row ? cells.y + cells.height - size.height : cells.y,
            sprites: new Map(chars.map((char, index) => [
                char,
                cropSprite(sheet, sheetWidth, {
                    x: index * step2,
                    y: 0,
                    width: size.width,
                    height: size.height
                })
            ]))
        };
    }));
    return {
        paint: ({ active, previous, elapsed }) => {
            const frame = base.slice();
            rows.forEach(({ words, step: step2, top, sprites }, row) => {
                [...words[active] ?? ""].forEach((final, cell) => {
                    const from = words[previous][cell];
                    const since = elapsed - cell * CELL_DELAY;
                    const flip = Math.floor(since / FLIP_INTERVAL);
                    let char = final;
                    if (from !== final && flip < BASE_FLIPS + cell)
                        char = since < 0 ? from : LETTERS[(active * 7 + row * 5 + cell * 11 + flip * 17) % 26];
                    const sprite = sprites.get(char);
                    if (sprite)
                        drawSprite(frame, sprite, cells.x + cell * step2, top);
                });
            });
            return frame;
        }
    };
};
var SplitFlapImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const native = clip(data.native.name);
    const nameWidth = widest(data.targets.map((item) => clip(item.name)));
    const levelWidth = widest(data.targets.map((item) => item.level));
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
        style: {
            display: "flex",
            gap: 36,
            width: 934,
            height: 320,
            padding: "30px 36px",
            borderRadius: 24,
            background: palette2.deep
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 14,
                    width: 576,
                    overflow: "hidden"
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Line, { label: t3("speaks"), palette: palette2, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Flaps, {
                            word: native,
                            width: native.length,
                            size: flapSize(native.length),
                            color: palette2.primary
                        }) }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Line, { label: t3("learning"), palette: palette2, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Flaps, {
                            motion: "flaps",
                            word: clip(target.name),
                            width: nameWidth,
                            size: flapSize(nameWidth)
                        }) }) : null,
                    target ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Line, { label: t3("level"), palette: palette2, children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Flaps, {
                            motion: "flaps",
                            word: target.level,
                            width: levelWidth,
                            size: SIZES.small
                        }) }) : null,
                    data.tags.length ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Line, {
                        label: t3("interests"),
                        palette: palette2,
                        style: { marginTop: 4 },
                        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Chips, {
                            tags: data.tags,
                            palette: palette2,
                            measure,
                            max: 480,
                            small: true
                        })
                    }) : null
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                    width: 250,
                    paddingLeft: 30,
                    borderLeft: `1px dashed ${palette2.dark}`
                },
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 14 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Avatar, { data, size: 64, fontSize: 24 }),
                            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    minWidth: 0,
                                    maxWidth: 142
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                        style: {
                                            fontSize: 24,
                                            fontWeight: 800,
                                            lineHeight: 1.1,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.name
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                        style: {
                                            fontSize: 15,
                                            color: palette2.soft,
                                            marginTop: 2,
                                            whiteSpace: "nowrap",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis"
                                        },
                                        children: data.handle
                                    })
                                ]
                            })
                        ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { display: "flex", marginTop: "auto" } }),
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 7 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Kicker, { palette: palette2, style: { fontSize: 12 }, children: t3("freeTime") }),
                            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { style: { fontSize: 18, fontWeight: 700, whiteSpace: "pre" }, children: `${data.availability.days} ${data.availability.range}` })
                        ] }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 7 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Kicker, { palette: palette2, style: { fontSize: 12 }, children: data.time ? t3("localTimeIn", { country: data.country }) : data.country }),
                            data.time ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { style: { display: "flex", alignItems: "center", gap: 3 }, children: [...data.time].map((char, index) => char === ":" ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                    style: {
                                        fontSize: 21,
                                        fontWeight: 800,
                                        color: palette2.subtle,
                                        padding: "0 2px"
                                    },
                                    children: ":"
                                }, index) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Cell, {
                                    char,
                                    size: SIZES.clock,
                                    color: "#fff"
                                }, index)) }) : null
                        ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Brand, { color: "#fff", size: 13 })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/layouts/watermark.tsx
var import_jsx_runtime16 = __toESM(require_jsx_runtime());
var WatermarkImage = ({ data, active, palette: palette2, measure, t: t3 }) => {
    const target = data.targets[active];
    const footerStyle = { size: 16 };
    const footerWidth = (data.availability ? measure(data.availability.text, footerStyle) + 24 : 0) + (data.country || data.time ? clockLineWidth([data.country], data.time, measure, footerStyle) + 24 : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", {
        style: {
            display: "flex",
            flexDirection: "column",
            position: "relative",
            width: 934,
            height: 320,
            padding: "32px 40px",
            borderRadius: 24,
            background: palette2.deep,
            overflow: "hidden"
        },
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", {
                style: {
                    position: "absolute",
                    right: -20,
                    bottom: -56,
                    fontFamily: languageFont(data.native.code),
                    fontWeight: 700,
                    fontSize: 220,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    color: palette2.darker,
                    whiteSpace: "nowrap"
                },
                children: data.native.script
            }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: 18 }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Avatar, { data, size: 80, fontSize: 28 }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", flexDirection: "column", minWidth: 0 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", {
                                style: {
                                    fontSize: 36,
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis"
                                },
                                children: data.name
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", {
                                style: {
                                    fontSize: 18,
                                    color: palette2.soft,
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis"
                                },
                                children: data.handle
                            })
                        ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Brand, {
                        color: "#fff",
                        size: 16,
                        style: { marginLeft: "auto", alignSelf: "flex-start" }
                    })
                ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", gap: 56, marginTop: "auto" }, children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Kicker, { palette: palette2, children: t3("native") }),
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", {
                                style: {
                                    fontSize: 34,
                                    fontWeight: 800,
                                    lineHeight: 1.1,
                                    color: palette2.primary
                                },
                                children: data.native.name
                            }),
                            data.native.script !== data.native.name ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { style: { fontSize: 16, color: palette2.soft }, children: data.native.script }) : null
                        ] }),
                    target ? /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Kicker, { palette: palette2, children: t3("learning") }),
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", {
                                "data-motion": "cycle",
                                style: { display: "flex", flexDirection: "column", gap: 6 },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { style: { fontSize: 34, fontWeight: 800, lineHeight: 1.1 }, children: target.name }),
                                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { style: { fontSize: 16, color: palette2.soft }, children: target.level })
                                ]
                            })
                        ] }) : null
                ] }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    marginTop: 22,
                    fontSize: 16,
                    color: palette2.soft
                },
                children: [
                    data.availability ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("span", { children: data.availability.text }) : null,
                    data.country || data.time ? /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(ClockLine, { parts: [data.country], time: data.time }) : null,
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(Chips, {
                        tags: data.tags,
                        palette: palette2,
                        measure,
                        max: 854 - footerWidth,
                        small: true,
                        style: { marginLeft: "auto" }
                    })
                ]
            })
        ]
    });
};
// src/features/Profile/DiscordCard/image/shape.tsx
var import_react2 = __toESM(require_react());
import sharp3 from "sharp";
import { loadArabic, loadShapingFont, shapingFamily } from "./fonts.js";
var import_jsx_runtime17 = __toESM(require_jsx_runtime());
var MEASURE = { size: 100, weight: 900, color: "#fff" };
var BASELINE = 0.35;
var SPACE = 0.26;
var ROOT = {
    size: 16,
    weight: 400,
    color: "#fff",
    lineHeight: 1.2,
    uppercase: false,
    room: Number.POSITIVE_INFINITY,
    bled: { top: 0, left: 0 }
};
var strut = (rise2) => `<span alpha="1" rise="${Math.round(rise2 * 1024)}">.</span>`;
var isolated = (text) => text.split(LIST).map((part, index) => index % 2 ? part : `\u2068${part.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}\u2069`).join("");
var registered = /* @__PURE__ */ new Map();
var register = ({ family, file }) => {
    if (!file)
        return;
    const cached = registered.get(file);
    if (cached)
        return cached;
    const ready = sharp3({
        text: { text: ".", font: `${family} 12`, fontfile: file }
    }).raw().toBuffer().catch((error) => {
        registered.delete(file);
        throw error;
    });
    registered.set(file, ready);
    return ready;
};
var getFont = async (script, weight) => ({
    family: shapingFamily(script),
    file: script === "Arabic" ? (await loadArabic()).get(weight) : await loadShapingFont(script)
});
var fontFor = async (text, weight) => {
    const [primary, ...fallback] = await Promise.all(scriptsIn(text).map((script) => getFont(script, weight)));
    await Promise.all(fallback.map(register));
    return {
        family: [primary, ...fallback].map((font) => font.family).join(","),
        file: primary.file
    };
};
var raster = async (text, { size, weight, color: color2 }, font) => {
    const { data, info } = await sharp3({
        text: {
            text: `\u200E<span foreground="${color2}" weight="${weight}">${strut(2 * size)}${strut(-size)}${isolated(text)}</span>`,
            font: `${font.family} ${size}`,
            fontfile: font.file,
            rgba: true,
            dpi: 72
        }
    }).raw().toBuffer({ resolveWithObject: true });
    let [left, top, right, bottom] = [info.width, info.height, 0, 0];
    for (let at = 3; at < data.length; at += 4) {
        if (!data[at])
            continue;
        const x = (at >> 2) % info.width;
        const y2 = Math.floor((at >> 2) / info.width);
        left = Math.min(left, x);
        top = Math.min(top, y2);
        right = Math.max(right, x + 1);
        bottom = Math.max(bottom, y2 + 1);
    }
    return {
        data,
        info,
        box: {
            left,
            top,
            width: Math.max(0, right - left),
            height: Math.max(0, bottom - top)
        },
        ascent: info.height - size - top
    };
};
var segmenter = new Intl.Segmenter();
var fit = async (text, style) => {
    const font = await fontFor(text, style.weight);
    let line = await raster(text, style, font);
    if (line.box.width > style.room) {
        const letters = Array.from(segmenter.segment(text), ({ segment }) => segment);
        while (line.box.width > style.room && letters.length > 1) {
            letters.pop();
            line = await raster(`${letters.join("").trimEnd()}\u2026`, style, font);
        }
    }
    const { box, data, info, ascent } = line;
    if (!box.width || !box.height)
        return null;
    const png = await sharp3(data, { raw: info }).extract(box).png().toBuffer();
    return {
        src: `data:image/png;base64,${png.toString("base64")}`,
        width: box.width,
        height: box.height,
        ascent
    };
};
var sides = (padding = 0) => {
    const [top, right = top, , left = right] = String(padding).split(" ").map(Number.parseFloat);
    return right + left;
};
var roomIn = (style, room) => {
    const outer = style.position === "absolute" ? Number.POSITIVE_INFINITY : room - (Number(style.marginLeft) || 0) - (Number(style.marginRight) || 0);
    const limits = [style.width, style.maxWidth].filter((limit) => typeof limit === "number");
    return Math.min(outer, ...limits) - sides(style.padding) - 2 * (Number.parseFloat(String(style.border)) || 0);
};
var bledBy = (offset) => Math.max(0, -(Number(offset) || 0));
var createTextShaper = async (data) => {
    const texts = new Set(cardText(data).filter((text) => SHAPED_TEXT.test(text)).flatMap((text) => [text, text.toLocaleUpperCase()]));
    if (!texts.size)
        return { shape: async (node) => node };
    const widths = new Map(await Promise.all([...texts].map(async (text) => {
        const { box } = await raster(text, MEASURE, await fontFor(text, MEASURE.weight));
        return [text, box.width / MEASURE.size];
    })));
    const lines = /* @__PURE__ */ new Map();
    const walk = async (node, inherited) => {
        if (Array.isArray(node))
            return Promise.all(node.map((child) => walk(child, inherited)));
        if (typeof node === "string" && SHAPED_TEXT.test(node))
            return walk(/* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { children: node }), inherited);
        if (!(0, import_react2.isValidElement)(node))
            return node;
        if (typeof node.type === "function") {
            const rendered = node.type(node.props);
            return walk((0, import_react2.isValidElement)(rendered) ? (0, import_react2.cloneElement)(rendered, { key: node.key }) : rendered, inherited);
        }
        const { style = {}, children } = node.props;
        const own = {
            size: Number(style.fontSize ?? inherited.size),
            weight: Number(style.fontWeight ?? inherited.weight),
            color: style.color ?? inherited.color,
            lineHeight: Number(style.lineHeight ?? inherited.lineHeight),
            uppercase: style.textTransform ? style.textTransform === "uppercase" : inherited.uppercase,
            room: roomIn(style, inherited.room),
            bled: style.position === "absolute" ? { top: bledBy(style.top), left: bledBy(style.left) } : inherited.bled
        };
        if (typeof children !== "string" || !SHAPED_TEXT.test(children))
            return (0, import_react2.cloneElement)(node, void 0, ...Array.isArray(children) ? await Promise.all(children.map((child) => walk(child, own))) : [await walk(children, own)]);
        const text = own.uppercase ? children.toLocaleUpperCase() : children;
        const key = JSON.stringify([text, own]);
        const line = lines.get(key) ?? fit(text.trim(), own);
        lines.set(key, line);
        const rasterized = await line;
        if (!rasterized)
            return (0, import_react2.cloneElement)(node, void 0, null);
        const { src, width, height, ascent } = rasterized;
        const box = own.size * own.lineHeight;
        const scale = Math.min(1, (box - own.bled.top) / height);
        const baseline = own.size * (own.lineHeight / 2 + BASELINE);
        const top = Math.max(own.bled.top, Math.min(baseline - ascent * scale, box - height * scale));
        return (0, import_react2.cloneElement)(node, { style: { ...style, display: "flex", overflow: "visible" } }, 
        /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", {
            style: {
                display: "flex",
                position: "relative",
                flexShrink: 1,
                minWidth: 0,
                width: width * scale,
                height: box,
                marginLeft: own.bled.left,
                marginRight: (text.length - text.trimEnd().length) * own.size * SPACE,
                overflow: "hidden"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("img", {
                src,
                width: width * scale,
                height: height * scale,
                alt: "",
                style: { position: "absolute", right: 0, top }
            })
        }));
    };
    return { widths, shape: (node) => walk(node, ROOT) };
};
// src/features/Profile/DiscordCard/image/staging.tsx
var import_react3 = __toESM(require_react());
var import_jsx_runtime18 = __toESM(require_jsx_runtime());
var staged = (node, { show = [], lite = false }, inside) => {
    const walk = (child, shown2 = inside) => staged(child, { show, lite }, shown2);
    if (Array.isArray(node))
        return node.map((child) => walk(child));
    if (!(0, import_react3.isValidElement)(node))
        return node;
    if (typeof node.type === "function") {
        const rendered = node.type(node.props);
        return walk((0, import_react3.isValidElement)(rendered) ? (0, import_react3.cloneElement)(rendered, { key: node.key }) : rendered);
    }
    const motion = node.props["data-motion"];
    const shown = motion ? show.includes(motion) : inside;
    const hidden = shown === false;
    const bare = hidden || lite && !shown;
    const kept = Object.entries(node.props.style ?? {}).filter(([key]) => !(bare && (key === "overflow" || key.endsWith("Shadow"))));
    const style = {
        ...Object.fromEntries(kept),
        ...hidden && { opacity: 0 }
    };
    const picture = node.type === "svg" || node.type === "img";
    if (picture && lite && !shown && !node.props["data-backdrop"])
        return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("div", {
            style: {
                display: "flex",
                width: node.props.width,
                height: node.props.height,
                ...style
            }
        }, node.key);
    const { children } = node.props;
    return (0, import_react3.cloneElement)(node, { style }, ...Array.isArray(children) ? children.map((child) => walk(child, shown)) : [walk(children, shown)]);
};
// src/features/Profile/DiscordCard/image/render.tsx
var import_jsx_runtime19 = __toESM(require_jsx_runtime());
var FPS = 25;
var IMAGE_LAYOUTS = {
    classic: [ClassicImage, cycling(17, { varies: true })],
    rank: [RankImage, rankMotion],
    split: [SplitImage, cycling(16)],
    photo: [PhotoImage, cycling(26)],
    bleed: [BleedImage, cycling(16)],
    diagonal: [DiagonalImage, cycling(16)],
    "exchange-pass": [ExchangePassImage, cycling(72)],
    metal: [MetalImage, metalMotion],
    orbit: [OrbitImage, orbitMotion],
    "now-playing": [NowPlayingImage, nowPlayingMotion],
    greeting: [GreetingImage, cycling(16)],
    mirror: [MirrorImage, cycling(16)],
    watermark: [WatermarkImage, cycling(16)],
    "character-select": [CharacterSelectImage, characterSelectMotion],
    "split-flap": [SplitFlapImage, splitFlapMotion]
};
var t2 = m2({
    locale: "en",
    messages: en_default,
    namespace: "DiscordCard"
});
var prepare = async ({ layout, data, banner, accent }, nowPlaying = "record") => {
    const languages2 = [data.native, ...data.targets];
    const zenText = languages2.filter(({ code }) => languageFont(code) === "Zen").flatMap(({ script, greeting }) => [script, greeting]).join("");
    const [figtree, mono, zen, chinese, text] = await Promise.all([
        loadFigtree(),
        loadMono(),
        loadZen(zenText),
        loadChineseFonts(languages2.map(({ code }) => languageFont(code))),
        createTextShaper(data)
    ]);
    const fonts = [...figtree, ...mono, ...zen, ...chinese];
    const [Layout, layoutMotion] = IMAGE_LAYOUTS[layout];
    const motion = layout === "now-playing" && nowPlaying === "marker" ? nowPlayingMarkerMotion : layoutMotion;
    const palette2 = cardPalette(banner, accent);
    const measure = createMeasure(fonts, text.widths);
    const sheet = async (element, width, height) => {
        const content = await text.shape(element);
        const png = new ImageResponse(
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
            style: {
                display: "flex",
                width,
                height,
                fontFamily: "Figtree",
                color: "#fff"
            },
            children: content
        }), { width, height, fonts });
        return new Uint8ClampedArray(await sharp4(await png.arrayBuffer()).ensureAlpha().raw().toBuffer());
    };
    const name = layout === "bleed" ? await sheet(
    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(BleedName, { data, palette: palette2, measure }), DISCORD_CARD_WIDTH, DISCORD_CARD_HEIGHT) : void 0;
    const ink = name && ((left, width) => inkBottom(name, left, width));
    const shots = /* @__PURE__ */ new Map();
    const shot = (options = {}) => {
        const key = JSON.stringify(options);
        const taken = shots.get(key) ?? sheet(staged(
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Layout, {
            data: options.data ?? data,
            active: options.active ?? 0,
            lit: options.lit,
            ink,
            palette: palette2,
            measure,
            t: t2
        }), options), DISCORD_CARD_WIDTH, DISCORD_CARD_HEIGHT);
        shots.set(key, taken);
        return taken;
    };
    return { motion, palette: palette2, measure, sheet, shot };
};
var loopOf = (layout, count) => layout === "now-playing" ? nowPlayingLoop(count) : count * DISCORD_CARD_CYCLE;
var timeline = (layout, count) => {
    const loop = loopOf(layout, count);
    const frames = Math.round(loop * FPS / 1e3);
    return {
        frames,
        start: (index) => Math.round(index * loop / frames)
    };
};
var renderDiscordCardAnimation = async (card, measure = measureLoad, nowPlaying = "record") => {
    const { motion, ...stage } = await measure("prepare", () => prepare(card, nowPlaying));
    const count = Math.max(1, card.data.targets.length);
    const { frames, start } = timeline(card.layout, count);
    const { paint, continuous } = await measure("motion", () => motion({ ...stage, data: card.data, t: t2, count }));
    const draw = continuous ? paint : resting(paint);
    return joinFrames([
        await measure("encode", async () => encodeFrames(frames, (index) => draw(beatAt(start(index), count)), (index) => start(index + 1) - start(index)))
    ]);
};
var renderDiscordCardStill = async (card, measure = measureLoad) => {
    const { motion, ...stage } = await measure("prepare", () => prepare(card));
    const pixels = await measure("draw", async () => (await motion({ ...stage, data: card.data, t: t2, count: 1 })).paint(beatAt(0, 1)));
    return measure("encode", () => sharp4(pixels, {
        raw: {
            width: DISCORD_CARD_WIDTH,
            height: DISCORD_CARD_HEIGHT,
            channels: 4
        }
    }).png().toBuffer());
};
// src/constants/discordCards.ts
var FREE_DISCORD_CARDS = [
    "classic",
    "rank",
    "split",
    "photo",
    "bleed",
    "diagonal"
];
var PREMIUM_DISCORD_CARDS = [
    "exchange-pass",
    "split-flap",
    "metal",
    "orbit",
    "now-playing",
    "greeting",
    "mirror",
    "watermark",
    "character-select"
];
var DISCORD_CARDS = [
    ...FREE_DISCORD_CARDS,
    ...PREMIUM_DISCORD_CARDS
];
var DEFAULT_DISCORD_CARD = "classic";
var isDiscordCardLayout = (id) => DISCORD_CARDS.includes(id);
var isPremiumDiscordCard = (id) => PREMIUM_DISCORD_CARDS.includes(id);
var isAllowedDiscordCard = (id, premium) => isDiscordCardLayout(id) && (premium || !isPremiumDiscordCard(id));
var resolveDiscordCard = (stored, premium) => stored && isAllowedDiscordCard(stored, premium) ? stored : DEFAULT_DISCORD_CARD;
// src/lib/cardProfile.ts
var toCardTheme = (profile, premium) => {
    let theme;
    if (profile.cardColor === CUSTOM_CARD_THEME_ID) {
        theme = premium && profile.customGradientFrom && profile.customGradientTo ? getCustomCardTheme({
            from: profile.customGradientFrom,
            to: profile.customGradientTo
        }) : void 0;
    }
    else if (profile.cardColor && (premium || !PREMIUM_CARD_THEMES.some((candidate) => candidate.id === profile.cardColor))) {
        theme = findCardTheme(profile.cardColor);
    }
    theme ??= getFreeCardTheme(0);
    if (premium && profile.accentOverride) {
        return { ...theme, accent: profile.accentOverride };
    }
    return theme;
};
var toAvailabilityPattern = (profile) => {
    if (profile.availabilityDays) {
        return {
            days: profile.availabilityDays,
            from: profile.availabilityFrom ?? "",
            to: profile.availabilityTo ?? "",
            anyTime: profile.availabilityAnyTime || void 0
        };
    }
    if (isValidAvailability(profile.availability) && profile.availability !== "flexible") {
        return availabilityPresetToPattern(profile.availability);
    }
    return void 0;
};
// src/lib/entitlements.ts
var ENTITLEMENT_LIMITS = {
    "profile.targetLanguages": { free: 2, premium: 10 },
    "profile.tags": { free: 5, premium: 8 },
    "profile.voiceIntroSeconds": { free: 8, premium: 20 },
    "discovery.bumpCooldownMs": {
        free: 3 * 60 * 60 * 1e3,
        premium: 90 * 60 * 1e3
    },
    "discovery.monthlyBoosts": { free: 0, premium: 3 }
};
var entitlementLimit = (key, premium) => ENTITLEMENT_LIMITS[key][premium ? "premium" : "free"];
var isPremiumDiscordId = (discordUserId) => (process.env.POLYCORD_PREMIUM_USER_IDS ?? "").split(",").map((id) => id.trim()).includes(discordUserId);
// src/lib/premiumAccount.ts
var isUpcoming = (date) => date !== null && date.getTime() > Date.now();
var hasActivePremiumGrant = ({ premiumGrantedUntil }) => isUpcoming(premiumGrantedUntil);
var hasDiscordSupporter = ({ discordSupporterRole, discordPaidUntil }) => discordSupporterRole || isUpcoming(discordPaidUntil);
var hasDiscordAppSubscription = ({ discordAppSubscribed, discordAppUntil }) => discordAppSubscribed || isUpcoming(discordAppUntil);
var isPremiumAccount = (user) => isPremiumDiscordId(user.discordUserId) || hasActivePremiumGrant(user) || hasDiscordSupporter(user) || hasDiscordAppSubscription(user);
// src/features/Profile/DiscordCard/lookup.ts
var dateOf = (value) => value ? new Date(value) : null;
var discordCardFromLookup = (lookup, now = /* @__PURE__ */ new Date()) => {
    const premium = isPremiumAccount({
        discordUserId: lookup.discordUserId,
        premiumGrantedUntil: dateOf(lookup.premiumGrantedUntil),
        discordSupporterRole: lookup.discordSupporterRole,
        discordPaidUntil: dateOf(lookup.discordPaidUntil),
        discordAppSubscribed: lookup.discordAppSubscribed,
        discordAppUntil: dateOf(lookup.discordAppUntil)
    });
    const targets = lookup.targetLanguages.length ? lookup.targetLanguages : [{ language: lookup.targetLanguage, level: lookup.proficiencyLevel }];
    return discordCardOf(resolveDiscordCard(lookup.discordCard, premium), toCardTheme(lookup, premium), {
        displayName: lookup.displayName,
        discordUsername: lookup.allowAnonymousCopy ? lookup.discordUsername : void 0,
        avatarUrl: lookup.avatarUrl ?? void 0,
        primaryLanguage: lookup.primaryLanguage,
        targetLanguages: targets.slice(0, entitlementLimit("profile.targetLanguages", premium)),
        tags: normalizeTags(lookup.tags.slice(0, entitlementLimit("profile.tags", premium))),
        country: lookup.country ?? void 0,
        timezone: lookup.displayTimezone ? lookup.timezone ?? void 0 : void 0,
        availability: lookup.displayAvailability ? toAvailabilityPattern(lookup) : void 0
    }, now);
};
export { discordCardExtension, discordCardFromLookup, renderDiscordCardAnimation, renderDiscordCardStill };
