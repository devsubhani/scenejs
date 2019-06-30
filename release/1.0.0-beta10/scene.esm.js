/*
Copyright (c) 2018 Daybrush
license: MIT
author: Daybrush
repository: https://github.com/daybrush/scenejs.git
@version 1.0.0-beta10
*/
/*! *****************************************************************************
Copyright (c) Microsoft Corporation. All rights reserved.
Licensed under the Apache License, Version 2.0 (the "License"); you may not use
this file except in compliance with the License. You may obtain a copy of the
License at http://www.apache.org/licenses/LICENSE-2.0

THIS CODE IS PROVIDED ON AN *AS IS* BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
KIND, EITHER EXPRESS OR IMPLIED, INCLUDING WITHOUT LIMITATION ANY IMPLIED
WARRANTIES OR CONDITIONS OF TITLE, FITNESS FOR A PARTICULAR PURPOSE,
MERCHANTABLITY OR NON-INFRINGEMENT.

See the Apache Version 2.0 License for specific language governing permissions
and limitations under the License.
***************************************************************************** */

/* global Reflect, Promise */
var extendStatics = function (d, b) {
  extendStatics = Object.setPrototypeOf || {
    __proto__: []
  } instanceof Array && function (d, b) {
    d.__proto__ = b;
  } || function (d, b) {
    for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p];
  };

  return extendStatics(d, b);
};

function __extends(d, b) {
  extendStatics(d, b);

  function __() {
    this.constructor = d;
  }

  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __decorate(decorators, target, key, desc) {
  var c = arguments.length,
      r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc,
      d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}

var PREFIX = "__SCENEJS_";
var TIMING_FUNCTION = "animation-timing-function";
var ROLES = {
  transform: {},
  filter: {},
  attribute: {}
};
var ALIAS = {
  easing: [TIMING_FUNCTION]
};
var FIXED = {
  "animation-timing-function": true,
  "contents": true
};
var MAXIMUM = 1000000;
var THRESHOLD = 0.000001;
var DURATION = "duration";
var FILL_MODE = "fillMode";
var DIRECTION = "direction";
var ITERATION_COUNT = "iterationCount";
var DELAY = "delay";
var EASING = "easing";
var PLAY_SPEED = "playSpeed";
var EASING_NAME = "easingName";
var ITERATION_TIME = "iterationTime";
var PAUSED = "paused";
var ENDED = "ended";
var TIMEUPDATE = "timeupdate";
var ANIMATE = "animate";
var PLAY = "play";
var RUNNING = "running";
var ITERATION = "iteration";
var RGBA = "rgba";
var START_ANIMATION = "startAnimation";
var PAUSE_ANIMATION = "pauseAnimation";
var ALTERNATE = "alternate";
var REVERSE = "reverse";
var ALTERNATE_REVERSE = "alternate-reverse";
var NORMAL = "normal";
var INFINITE = "infinite";
var PLAY_STATE = "playState";
var FUNCTION = "function";
var PROPERTY = "property";
/**
* option name list
* @name Scene.OPTIONS
* @memberof Scene
* @static
* @type {string[]}
* @example
* Scene.OPTIONS // ["duration", "fillMode", "direction", "iterationCount", "delay", "easing", "playSpeed"]
*/

var OPTIONS = [DURATION, FILL_MODE, DIRECTION, ITERATION_COUNT, DELAY, EASING, PLAY_SPEED];
/**
* Event name list
* @name Scene.EVENTS
* @memberof Scene
* @static
* @type {string[]}
* @example
* Scene.EVENTS // ["paused", "ended", "timeupdate", "animate", "play", "iteration"];
*/

var EVENTS = [PAUSED, ENDED, TIMEUPDATE, ANIMATE, PLAY, ITERATION];
var prefixes = ["webkit", "ms", "moz", "o"];

var checkProperties = function (property) {
  var styles = (document.body || document.documentElement).style;
  var length = prefixes.length;

  if (typeof styles[property] !== "undefined") {
    return property;
  }

  for (var i = 0; i < length; ++i) {
    var name = "-" + prefixes[i] + "-" + property;

    if (typeof styles[name] !== "undefined") {
      return name;
    }
  }

  return "";
};

var TRANSFORM =
/*#__PURE__*/
checkProperties("transform");
var FILTER =
/*#__PURE__*/
checkProperties("filter");
var ANIMATION =
/*#__PURE__*/
checkProperties("animation");
var KEYFRAMES =
/*#__PURE__*/
ANIMATION.replace("animation", "keyframes");

/**
* Make string, array to PropertyObject for the dot product
* @memberof Scene
*/
var PropertyObject =
/*#__PURE__*/
function () {
  /**
    * @param {String|Array} value - This value is in the array format ..
    * @param {String} separator - Array separator.
    * @example
  var obj1 = new PropertyObject("1,2,3", ",");
  var obj2 = new PropertyObject([1,2,3], " ");
  var obj3 = new PropertyObject("1$2$3", "$");
   // rgba(100, 100, 100, 0.5)
  var obj4 = new PropertyObject([100,100,100,0.5], {
    "separator" : ",",
    "prefix" : "rgba(",
    "suffix" : ")"
  });
     */
  function PropertyObject(value, options) {
    if (options === void 0) {
      options = {};
    }

    this.options = {
      prefix: "",
      suffix: "",
      model: "",
      type: "",
      separator: ","
    };
    this.setOptions(options);
    this.init(value);
  }

  var __proto = PropertyObject.prototype;

  __proto.setOptions = function (options) {
    Object.assign(this.options, options);
    return this;
  };

  __proto.getOption = function (name) {
    return this.options[name];
  };
  /**
    * the number of values.
    * @example
  const obj1 = new PropertyObject("1,2,3", ",");
   console.log(obj1.length);
  // 3
     */


  __proto.size = function () {
    return this.value.length;
  };
  /**
    * retrieve one of values at the index
    * @param {Number} index - index
    * @return {Object} one of values at the index
    * @example
  const obj1 = new PropertyObject("1,2,3", ",");
   console.log(obj1.get(0));
  // 1
     */


  __proto.get = function (index) {
    return this.value[index];
  };
  /**
    * Set the value at that index
    * @param {Number} index - index
    * @param {Object} value - text, a number, object to set
    * @return {PropertyObject} An instance itself
    * @example
  const obj1 = new PropertyObject("1,2,3", ",");
  obj1.set(0, 2);
  console.log(obj1.toValue());
  // 2,2,3
     */


  __proto.set = function (index, value) {
    this.value[index] = value;
    return this;
  };
  /**
    * create a copy of an instance itself.
    * @return {PropertyObject} clone
    * @example
  const obj1 = new PropertyObject("1,2,3", ",");
  const obj2 = obj1.clone();
     */


  __proto.clone = function () {
    var arr = this.value.map(function (v) {
      return v instanceof PropertyObject ? v.clone() : v;
    });
    return new PropertyObject(arr, {
      separator: this.options.separator,
      prefix: this.options.prefix,
      suffix: this.options.suffix,
      model: this.options.model,
      type: this.options.type
    });
  };
  /**
    * Make Property Object to String
    * @return {String} Make Property Object to String
    * @example
  //rgba(100, 100, 100, 0.5)
  const obj4 = new PropertyObject([100,100,100,0.5], {
    "separator" : ",",
    "prefix" : "rgba(",
    "suffix" : ")",
  });
  console.log(obj4.toValue());
  // "rgba(100,100,100,0.5)"
    */


  __proto.toValue = function () {
    return this.options.prefix + this.join() + this.options.suffix;
  };
  /**
    * Make Property Object's array to String
    * @return {String} Join the elements of an array into a string
    * @example
    //rgba(100, 100, 100, 0.5)
    var obj4 = new PropertyObject([100,100,100,0.5], {
        "separator" : ",",
        "prefix" : "rgba(",
        "suffix" : ")"
    });
    obj4.join();  // =>   "100,100,100,0.5"
     */


  __proto.join = function () {
    return this.value.map(function (v) {
      return v instanceof PropertyObject ? v.toValue() : v;
    }).join(this.options.separator);
  };
  /**
    * executes a provided function once per array element.
    * @param {Function} callback - Function to execute for each element, taking three arguments
    * @param {All} [callback.currentValue] The current element being processed in the array.
    * @param {Number} [callback.index] The index of the current element being processed in the array.
    * @param {Array} [callback.array] the array.
    * @return {PropertyObject} An instance itself
    * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach|MDN Array.forEach()} reference to MDN document.
    * @example
  //rgba(100, 100, 100, 0.5)
  var obj4 = new PropertyObject([100,100,100,0.5], {
    "separator" : ",",
    "prefix" : "rgba(",
    "suffix" : ")"
  });
   obj4.forEach(t => {
    console.log(t);
  });  // =>   "100,100,100,0.5"
    */


  __proto.forEach = function (func) {
    this.value.forEach(func);
    return this;
  };

  __proto.init = function (value) {
    var type = typeof value;

    if (type === "string") {
      this.value = value.split(this.options.separator);
    } else if (type === "object") {
      this.value = value;
    } else {
      this.value = [value];
    }

    return this;
  };

  return PropertyObject;
}();

function setAlias(name, alias) {
  ALIAS[name] = alias;
}
function setRole(names, isProperty, isFixedProperty) {
  var length = names.length;
  var roles = ROLES;
  var fixed = FIXED;

  for (var i = 0; i < length - 1; ++i) {
    !roles[names[i]] && (roles[names[i]] = {});
    roles = roles[names[i]];

    if (isFixedProperty) {
      !fixed[names[i]] && (fixed[names[i]] = {});
      fixed = fixed[names[i]];
    }
  }

  isFixedProperty && (fixed[names[length - 1]] = true);
  roles[names[length - 1]] = isProperty ? true : {};
}
function getType(value) {
  var type = typeof value;

  if (type === "object") {
    if (isArray(value)) {
      return "array";
    } else if (value instanceof PropertyObject) {
      return "property";
    }
  } else if (type === "string" || type === "number") {
    return "value";
  }

  return type;
}
function toFixed(num) {
  return Math.round(num * MAXIMUM) / MAXIMUM;
}
function isInProperties(roles, args, isCheckTrue) {
  var length = args.length;
  var role = roles;

  if (length === 0) {
    return false;
  }

  for (var i = 0; i < length; ++i) {
    if (role === true) {
      return false;
    }

    role = role[args[i]];

    if (!role || !isCheckTrue && role === true) {
      return false;
    }
  }

  return true;
}
function isRole(args, isCheckTrue) {
  return isInProperties(ROLES, args, isCheckTrue);
}
function isFixed(args) {
  return isInProperties(FIXED, args, true);
}
function isUndefined(value) {
  return typeof value === "undefined";
}
function isObject(value) {
  return value && typeof value === "object";
}
function isArray(value) {
  return Array.isArray(value);
}
function isString(value) {
  return typeof value === "string";
}
function splitUnit(text) {
  var matches = /^([^\d|e|\-|\+]*)((?:\d|\.|-|e-|e\+)+)(\S*)$/g.exec(text);

  if (!matches) {
    return {
      prefix: "",
      unit: "",
      value: NaN
    };
  }

  var prefix = matches[1];
  var value = matches[2];
  var unit = matches[3];
  return {
    prefix: prefix,
    unit: unit,
    value: parseFloat(value)
  };
} // export function camelize(str: string) {
// 	return str.replace(/[\s-_]([a-z])/g, (all, letter) => letter.toUpperCase());
// }

function decamelize(str) {
  return str.replace(/([a-z])([A-Z])/g, function (all, letter, letter2) {
    return letter + "-" + letter2.toLowerCase();
  });
}
function isPausedCSS(item) {
  return item.state.playCSS && item.getPlayState() === PAUSED;
}
function playCSS(item, exportCSS, properties) {
  if (properties === void 0) {
    properties = {};
  }

  if (!ANIMATION || item.getPlayState() === RUNNING) {
    return;
  }

  if (isPausedCSS(item)) {
    item.addPlayClass(true, properties);
  } else {
    if (item.isEnded()) {
      item.setTime(0);
    }

    exportCSS && item.exportCSS();
    var el = item.addPlayClass(false, properties);

    if (!el) {
      return;
    }

    addAnimationEvent(item, el);
    item.setState({
      playCSS: true
    });
  }

  item.setPlayState(RUNNING);
  item.trigger(PLAY);
}
function addAnimationEvent(item, el) {
  var duration = item.getDuration();
  var isZeroDuration = !duration || !isFinite(duration);

  var animationend = function () {
    if (!isZeroDuration) {
      item.setState({
        playCSS: false
      });
      item.finish();
    }
  };

  item.on(ENDED, function () {
    el.removeEventListener("animationend", animationend);
    el.removeEventListener("animationiteration", animationiteration);
  });

  var animationiteration = function (_a) {
    var elapsedTime = _a.elapsedTime;
    var currentTime = elapsedTime;
    var iterationCount = isZeroDuration ? 0 : currentTime / duration;
    item.state.currentTime = currentTime;
    item.setCurrentIterationCount(iterationCount);
  };

  el.addEventListener("animationend", animationend);
  el.addEventListener("animationiteration", animationiteration);
}

/**
* attach and trigger event handlers.
* @memberof Scene
*/

var EventTrigger =
/*#__PURE__*/
function () {
  /**
    * @example
  const et = new Scene.EventTrigger();
  const scene = new Scene();
   scene.on("call", e => {
    console.log(e.param);
  });
  et.on("call", e => {
    console.log(e.param);
  });
  scene.trigger("call", {param: 1});
  et.trigger("call", {param: 1});
     */
  function EventTrigger() {
    this.events = {};
  }
  /**
    * Attach an event handler function for one or more events to target
    * @param {String} name - event's name
    * @param {Function} callback -  function to execute when the event is triggered.
    * @return {EventTrigger} An Instance itself.
    * @example
  target.on("animate", function() {
    console.log("animate");
  });
   target.trigger("animate");
       */


  var __proto = EventTrigger.prototype;

  __proto.on = function (name, callback) {
    var _this = this;

    var events = this.events;

    if (isObject(name)) {
      for (var i in name) {
        this.on(i, name[i]);
      }

      return this;
    }

    if (!(name in events)) {
      events[name] = [];
    }

    if (!callback) {
      return this;
    }

    if (isObject(callback)) {
      callback.forEach(function (func) {
        return _this.on(name, func);
      });
      return this;
    }

    var event = events[name];
    event.push(callback);
    return this;
  };
  /**
    * Dettach an event handler function for one or more events to target
    * @param {String} name - event's name
    * @param {Function} callback -  function to execute when the event is triggered.
    * @return {EventTrigger} An Instance itself.
    * @example
  const callback = function() {
    console.log("animate");
  };
  target.on("animate", callback);
   target.off("animate", callback);
  target.off("animate");
       */


  __proto.off = function (name, callback) {
    if (!name) {
      this.events = {};
    } else if (!callback) {
      this.events[name] = [];
    } else {
      var callbacks = this.events[name];

      if (!callbacks) {
        return this;
      }

      var index = callbacks.indexOf(callback);

      if (index !== -1) {
        callbacks.splice(index, 1);
      }
    }

    return this;
  };
  /**
    * execute event handler
    * @param {String} name - event's name
    * @param {Function} [...data] - event handler's additional parameter
    * @return {EventTrigger} An Instance itself.
    * @example
  target.on("animate", function(a1, a2) {
    console.log("animate", a1, a2);
  });
   target.trigger("animate", [1, 2]); // log => "animate", 1, 2
       */


  __proto.trigger = function (name) {
    var _this = this;

    var data = [];

    for (var _i = 1; _i < arguments.length; _i++) {
      data[_i - 1] = arguments[_i];
    }

    var events = this.events;

    if (!(name in events)) {
      return this;
    }

    var event = events[name];

    if (data.length) {
      var target = data[0];
      target.type = name;
      target.currentTarget = this;
      !target.target && (target.target = this);
    }

    event.forEach(function (callback) {
      callback.apply(_this, data);
    });
    return this;
  };

  return EventTrigger;
}();

function cubic(y1, y2, t) {
  var t2 = 1 - t; // Bezier Curve Formula

  return t * t * t + 3 * t * t * t2 * y2 + 3 * t * t2 * t2 * y1;
}

function solveFromX(x1, x2, x) {
  // x  0 ~ 1
  // t 0 ~ 1
  var t = x;
  var solveX = x;
  var dx = 1;

  while (Math.abs(dx) > 1 / 1000) {
    // 예상 t초에 의한 _x값
    solveX = cubic(x1, x2, t);
    dx = solveX - x; // 차이가 미세하면 그 값을 t로 지정

    if (Math.abs(dx) < 1 / 1000) {
      return t;
    }

    t -= dx / 2;
  }

  return t;
}
/**
 * @namespace easing
 */

/**
* Cubic Bezier curve.
* @memberof easing
* @func bezier
* @param {number} [x1] - point1's x
* @param {number} [y1] - point1's y
* @param {number} [x2] - point2's x
* @param {number} [y2] - point2's y
* @return {function} the curve function
* @example
import {bezier} from "scenejs";
Scene.bezier(0, 0, 1, 1) // LINEAR
Scene.bezier(0.25, 0.1, 0.25, 1) // EASE
*/


function bezier(x1, y1, x2, y2) {
  /*
        x = f(t)
        calculate inverse function by x
        t = f-1(x)
    */
  var func = function (x) {
    var t = solveFromX(x1, x2, Math.max(Math.min(1, x), 0));
    return cubic(y1, y2, t);
  };

  func.easingName = "cubic-bezier(" + x1 + "," + y1 + "," + x2 + "," + y2 + ")";
  return func;
}
/**
* Specifies a stepping function
* @see {@link https://www.w3schools.com/cssref/css3_pr_animation-timing-function.asp|CSS3 Timing Function}
* @memberof easing
* @func steps
* @param {number} count - point1's x
* @param {"start" | "end"} postion - point1's y
* @return {function} the curve function
* @example
import {steps} from "scenejs";
Scene.steps(1, "start") // Scene.STEP_START
Scene.steps(1, "end") // Scene.STEP_END
*/

function steps(count, position) {
  var func = function (time) {
    var level = 1 / count;

    if (time >= 1) {
      return 1;
    }

    return (position === "start" ? level : 0) + Math.floor(time / level) * level;
  };

  func.easingName = "steps(" + count + ", " + position + ")";
  return func;
}
/**
* Equivalent to steps(1, start)
* @memberof easing
* @name STEP_START
* @static
* @type {function}
* @example
import {STEP_START} from "scenejs";
Scene.STEP_START // steps(1, start)
*/

var STEP_START =
/*#__PURE__#*/
steps(1, "start");
/**
* Equivalent to steps(1, end)
* @memberof easing
* @name STEP_END
* @static
* @type {function}
* @example
import {STEP_END} from "scenejs";
Scene.STEP_END // steps(1, end)
*/

var STEP_END =
/*#__PURE__#*/
steps(1, "end");
/**
* Linear Speed (0, 0, 1, 1)
* @memberof easing
* @name LINEAR
* @static
* @type {function}
* @example
import {LINEAR} from "scenejs";
Scene.LINEAR
*/

var LINEAR =
/*#__PURE__#*/
bezier(0, 0, 1, 1);
/**
* Ease Speed (0.25, 0.1, 0.25, 1)
* @memberof easing
* @name EASE
* @static
* @type {function}
* @example
import {EASE} from "scenejs";
Scene.EASE
*/

var EASE =
/*#__PURE__#*/
bezier(0.25, 0.1, 0.25, 1);
/**
* Ease In Speed (0.42, 0, 1, 1)
* @memberof easing
* @name EASE_IN
* @static
* @type {function}
* @example
import {EASE_IN} from "scenejs";
Scene.EASE_IN
*/

var EASE_IN =
/*#__PURE__#*/
bezier(0.42, 0, 1, 1);
/**
* Ease Out Speed (0, 0, 0.58, 1)
* @memberof easing
* @name EASE_OUT
* @static
* @type {function}
* @example
import {EASE_OUT} from "scenejs";
Scene.EASE_OUT
*/

var EASE_OUT =
/*#__PURE__#*/
bezier(0, 0, 0.58, 1);
/**
* Ease In Out Speed (0.42, 0, 0.58, 1)
* @memberof easing
* @name EASE_IN_OUT
* @static
* @type {function}
* @example
import {EASE_IN_OUT} from "scenejs";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

Scene.EASE_IN_OUT
*/

var EASE_IN_OUT =
/*#__PURE__#*/
bezier(0.42, 0, 0.58, 1);

var lastTime = 0;

function camelize(str) {
  return str.replace(/[\s-_]([a-z])/g, function (all, letter) {
    return letter.toUpperCase();
  });
}

function GetterSetter(getter, setter, parent) {
  return function (constructor) {
    var prototype = constructor.prototype;
    getter.forEach(function (name) {
      prototype[camelize("get " + name)] = function () {
        return this[parent][name];
      };
    });
    setter.forEach(function (name) {
      prototype[camelize("set " + name)] = function (value) {
        this[parent][name] = value;
        return this;
      };
    });
  };
}

var requestAnimFrame =
/*#__PURE__*/
function () {
  return window.requestAnimationFrame || window.webkitRequestAnimationFrame || window.mozRequestAnimationFrame || function (callback) {
    var currTime = Date.now();
    var timeToCall = Math.max(0, 16 - (currTime - lastTime));
    var id = window.setTimeout(function () {
      callback(currTime + timeToCall);
    }, 1000 / 60);
    lastTime = currTime + timeToCall;
    return id;
  };
}();

function isDirectionReverse(currentIterationCount, iteraiontCount, direction) {
  if (direction === REVERSE) {
    return true;
  } else if (iteraiontCount !== "infinite" && currentIterationCount === iteraiontCount && iteraiontCount % 1 === 0) {
    return direction === (currentIterationCount % 2 >= 1 ? ALTERNATE_REVERSE : ALTERNATE);
  }

  return direction === (currentIterationCount % 2 >= 1 ? ALTERNATE : ALTERNATE_REVERSE);
}
/**
* @typedef {Object} AnimatorOptions The Animator options. Properties used in css animation.
* @property {number} [duration] The duration property defines how long an animation should take to complete one cycle.
* @property {"none"|"forwards"|"backwards"|"both"} [fillMode] The fillMode property specifies a style for the element when the animation is not playing (before it starts, after it ends, or both).
* @property {"infinite"|number} [iterationCount] The iterationCount property specifies the number of times an animation should be played.
* @property {array|function} [easing] The easing(timing-function) specifies the speed curve of an animation.
* @property {number} [delay] The delay property specifies a delay for the start of an animation.
* @property {"normal"|"reverse"|"alternate"|"alternate-reverse"} [direction] The direction property defines whether an animation should be played forwards, backwards or in alternate cycles.
*/

/**
* play video, animation, the others
* @memberof Scene
* @class Animator
* @extends Scene.EventTrigger
* @see {@link https://www.w3schools.com/css/css3_animations.asp|CSS3 Animation}
* @param {AnimatorOptions} [options] - animator's options
* @example
const animator = new Animator({
    delay: 2,
    diretion: "alternate",
    duration: 2,
    fillMode: "forwards",
    iterationCount: 3,
    easing: Scene.eaasing.EASE,
});
*/

var setters = [ITERATION_COUNT, DELAY, FILL_MODE, DIRECTION, PLAY_SPEED, DURATION, PLAY_SPEED, ITERATION_TIME, PLAY_STATE];
var getters = setters.concat([EASING, EASING_NAME]);

var Animator =
/*#__PURE__*/
function (_super) {
  __extends(Animator, _super);

  function Animator(options) {
    var _this = _super.call(this) || this;

    _this.options = {};
    _this.state = {
      id: "",
      easing: 0,
      easingName: "linear",
      iterationCount: 1,
      delay: 0,
      fillMode: "forwards",
      direction: NORMAL,
      playSpeed: 1,
      currentTime: 0,
      iterationTime: -1,
      currentIterationCount: 0,
      tickTime: 0,
      prevTime: 0,
      playState: PAUSED,
      duration: 0
    };

    _this.setOptions(options);

    return _this;
  }
  /**
    * set animator's easing.
    * @method Scene.Animator#setEasing
    * @param {array| function} curverArray - The speed curve of an animation.
    * @return {Scene.Animator} An instance itself.
    * @example
  animator.({
    delay: 2,
    diretion: "alternate",
    duration: 2,
    fillMode: "forwards",
    iterationCount: 3,
    easing: Scene.easing.EASE,
  });
    */


  var __proto = Animator.prototype;

  __proto.setEasing = function (curveArray) {
    var easing = Array.isArray(curveArray) ? bezier(curveArray[0], curveArray[1], curveArray[2], curveArray[3]) : curveArray;
    var easingName = easing[EASING_NAME] || "linear";
    this.setState({
      easing: easing,
      easingName: easingName
    });
    return this;
  };
  /**
    * set animator's options.
    * @method Scene.Animator#setOptions
    * @see {@link https://www.w3schools.com/css/css3_animations.asp|CSS3 Animation}
    * @param {Object} [AnimatorOptions] - animator's options
    * @return {Scene.Animator} An instance itself.
    * @example
  animator.({
    delay: 2,
    diretion: "alternate",
    duration: 2,
    fillMode: "forwards",
    iterationCount: 3,
    easing: Scene.eaasing.EASE,
  });
    */


  __proto.setOptions = function (options) {
    if (options === void 0) {
      options = {};
    }

    for (var name in options) {
      var value = options[name];

      if (name === EASING) {
        this.setEasing(value);
        continue;
      } else if (name === DURATION) {
        value && this.setDuration(value);
        continue;
      }

      (name in this.state ? this.state : this.options)[name] = value;
    }

    return this;
  };
  /**
    * Get the animator's total duration including delay
    * @method Scene.Animator#getTotalDuration
    * @return {number} Total duration
    * @example
  animator.getTotalDuration();
    */


  __proto.getTotalDuration = function () {
    if (this.state[ITERATION_COUNT] === INFINITE) {
      return Infinity;
    }

    return this.state[DELAY] + this.getActiveDuration();
  };
  /**
    * Get the animator's total duration excluding delay
    * @method Scene.Animator#getActiveDuration
    * @return {number} Total duration excluding delay
    * @example
  animator.getTotalDuration();
    */


  __proto.getActiveDuration = function () {
    if (this.state[ITERATION_COUNT] === INFINITE) {
      return Infinity;
    }

    return this.getDuration() * this.state[ITERATION_COUNT];
  };
  /**
    * Check if the animator has reached the end.
    * @method Scene.Animator#isEnded
    * @return {boolean} ended
    * @example
  animator.isEnded(); // true or false
    */


  __proto.isEnded = function () {
    if (this.state.tickTime === 0 && this.state[PLAY_STATE] === PAUSED) {
      return true;
    } else if (this.getTime() < this.getActiveDuration()) {
      return false;
    }

    return true;
  };
  /**
    *Check if the animator is paused:
    * @method Scene.Animator#isPaused
    * @return {boolean} paused
    * @example
  animator.isPaused(); // true or false
    */


  __proto.isPaused = function () {
    return this.state[PLAY_STATE] === PAUSED;
  };

  __proto.setNext = function (animator) {
    this.on(ENDED, function () {
      animator.play();
    });
    return this;
  };
  /**
    * play animator
    * @method Scene.Animator#play
    * @return {Scene.Animator} An instance itself.
    */


  __proto.play = function () {
    var _this = this;

    this.state[PLAY_STATE] = RUNNING;

    if (this.isEnded()) {
      this.setTickTime(0);
    }

    this.state.tickTime = this.getTime();
    requestAnimFrame(function (time) {
      _this.state.prevTime = time;

      _this.tick(time);
    });
    /**
         * This event is fired when play animator.
         * @event Scene.Animator#play
         */

    this.trigger(PLAY);
    return this;
  };
  /**
    * pause animator
    * @method Scene.Animator#pause
    * @return {Scene.Animator} An instance itself.
    */


  __proto.pause = function () {
    this.state[PLAY_STATE] = PAUSED;
    /**
         * This event is fired when animator is paused.
         * @event Scene.Animator#paused
         */

    this.trigger(PAUSED);
    return this;
  };
  /**
     * end animator
     * @method Scene.Animator#finish
     * @return {Scene.Animator} An instance itself.
    */


  __proto.finish = function () {
    this.end();
    return this;
  };
  /**
     * end animator
     * @method Scene.Animator#end
     * @return {Scene.Animator} An instance itself.
    */


  __proto.end = function () {
    this.pause();
    /**
         * This event is fired when animator is ended.
         * @event Scene.Animator#ended
         */

    this.trigger(ENDED);
    return this;
  };
  /**
    * reset animator
    * @method Scene.Animator#reset
    * @return {Scene.Animator} An instance itself.
    */


  __proto.reset = function () {
    this.state.tickTime = 0;
    this.setTime(0);
    this.pause();
    return this;
  };
  /**
    * set currentTime
    * @method Scene.Animator#setTime
    * @param {Number|String} time - currentTime
    * @return {Scene.Animator} An instance itself.
    * @example
   animator.setTime("from"); // 0
  animator.setTime("to"); // 100%
  animator.setTime("50%");
  animator.setTime(10);
  animator.getTime() // 10
    */


  __proto.setTime = function (time, isTick) {
    var activeDuration = this.getActiveDuration();
    var currentTime = isTick ? time : this.getUnitTime(time);
    this.state.tickTime = this.state.delay + currentTime;

    if (currentTime < 0) {
      currentTime = 0;
    } else if (currentTime > activeDuration) {
      currentTime = activeDuration;
    }

    this.state.currentTime = currentTime;
    this.calculateIterationTime();

    if (this.isDelay()) {
      return this;
    }
    /**
         * This event is fired when the animator updates the time.
         * @event Scene.Animator#timeupdate
         * @param {Object} param The object of data to be sent to an event.
         * @param {Number} param.currentTime The total time that the animator is running.
         * @param {Number} param.time The iteration time during duration that the animator is running.
         * @param {Number} param.iterationCount The iteration count that the animator is running.
         */


    this.trigger(TIMEUPDATE, {
      currentTime: currentTime,
      time: this.getIterationTime(),
      iterationCount: this.getIterationCount()
    });
    return this;
  };

  __proto.getState = function (name) {
    return this.state[name];
  };

  __proto.setState = function (object) {
    for (var name in object) {
      this.state[name] = object[name];
    }

    return this;
  };
  /**
    * Get the animator's current time
    * @method Scene.Animator#getTime
    * @return {number} current time
    * @example
  animator.getTime();
    */


  __proto.getTime = function () {
    return this.state.currentTime;
  };

  __proto.getUnitTime = function (time) {
    if (isString(time)) {
      var duration = this.getDuration() || 100;

      if (time === "from") {
        return 0;
      } else if (time === "to") {
        return duration;
      }

      var _a = splitUnit(time),
          unit = _a.unit,
          value = _a.value;

      if (unit === "%") {
        !this.getDuration() && (this.state.duration = duration);
        return parseFloat(time) / 100 * duration;
      } else if (unit === ">") {
        return value + THRESHOLD;
      } else {
        return value;
      }
    } else {
      return toFixed(time);
    }
  };
  /**
     * Check if the current state of animator is delayed.
     * @method Scene.Animator#isDelay
     * @return {boolean} check delay state
     */


  __proto.isDelay = function () {
    var _a = this.state,
        delay = _a.delay,
        tickTime = _a.tickTime;
    return delay > 0 && tickTime < delay;
  };

  __proto.setCurrentIterationCount = function (iterationCount) {
    var state = this.state;
    var passIterationCount = Math.floor(iterationCount);

    if (state.currentIterationCount < passIterationCount) {
      /**
            * The event is fired when an iteration of an animation ends.
            * @event Scene.Animator#iteration
            * @param {Object} param The object of data to be sent to an event.
            * @param {Number} param.currentTime The total time that the animator is running.
            * @param {Number} param.iterationCount The iteration count that the animator is running.
            */
      this.trigger("iteration", {
        currentTime: state.currentTime,
        iterationCount: passIterationCount
      });
    }

    state.currentIterationCount = iterationCount;
    return this;
  };

  __proto.calculateIterationTime = function () {
    var _a = this.state,
        iterationCount = _a.iterationCount,
        fillMode = _a.fillMode,
        direction = _a.direction;
    var duration = this.getDuration();
    var time = this.getTime();
    var currentIterationCount = duration === 0 ? 0 : time / duration;
    var currentIterationTime = duration ? time % duration : 0;

    if (!duration) {
      this.setIterationTime(0);
      return this;
    }

    this.setCurrentIterationCount(currentIterationCount); // direction : normal, reverse, alternate, alternate-reverse
    // fillMode : forwards, backwards, both, none

    var isReverse = isDirectionReverse(currentIterationCount, iterationCount, direction);

    if (isReverse) {
      currentIterationTime = duration - currentIterationTime;
    }

    if (iterationCount !== INFINITE) {
      var isForwards = fillMode === "both" || fillMode === "forwards"; // fill forwards

      if (currentIterationCount >= iterationCount) {
        currentIterationTime = duration * (isForwards ? iterationCount % 1 || 1 : 0);
        isReverse && (currentIterationTime = duration - currentIterationTime);
      }
    }

    this.setIterationTime(currentIterationTime);
    return this;
  };

  __proto.tick = function (now) {
    var _this = this;

    var state = this.state;
    var playSpeed = state.playSpeed,
        prevTime = state.prevTime;
    var currentTime = this.state.tickTime + Math.min(1000, now - prevTime) / 1000 * playSpeed;
    state.prevTime = now;
    this.setTickTime(currentTime);

    if (this.isEnded()) {
      this.end();
      return;
    }

    if (state[PLAY_STATE] === PAUSED) {
      return;
    }

    requestAnimFrame(function (time) {
      _this.tick(time);
    });
  };

  __proto.setTickTime = function (time) {
    this.setTime(time - this.state.delay, true);
  };

  Animator = __decorate([GetterSetter(getters, setters, "state")], Animator);
  return Animator;
}(EventTrigger);

/**
* @namespace
* @name Color
*/

var COLOR_MODELS = ["rgb", RGBA, "hsl", "hsla"];
/**
* Remove the # from the hex color.
* @memberof Color
* @param {String} hex - hex color
* @return {String} hex color
* @example
console.log(cutHex("#000000"))
// "000000"
*/

function cutHex(hex) {
  return hex.charAt(0) === "#" ? hex.substring(1) : hex;
}
/**
* convert hex color to rgb color.
* @memberof Color
* @param {String} hex - hex color
* @return {Array} rgb color
* @example
console.log(hexToRGB("#000000"));
// [0, 0, 0]
console.log(hexToRGB("#201045"));
// [32, 16, 69]
*/

function hexToRGB(hex) {
  var h = cutHex(hex);
  var r = parseInt(h.substring(0, 2), 16);
  var g = parseInt(h.substring(2, 4), 16);
  var b = parseInt(h.substring(4, 6), 16);
  var a = parseInt(h.substring(6, 8), 16) / 255;

  if (isNaN(a)) {
    a = 1;
  }

  return [r, g, b, a];
}
/**
* convert 3-digit hex color to 6-digit hex color.
* @memberof Color
* @param {String} hex - 3-digit hex color
* @return {String} 6-digit hex color
* @example
console.log(hex3to6("#123"));
// "#112233"
*/

function hex3to6(h) {
  var r = h.charAt(1);
  var g = h.charAt(2);
  var b = h.charAt(3);
  var arr = ["#", r, r, g, g, b, b];
  return arr.join("");
}
/**
* convert hsl color to rgb color.
* @memberof Color
* @param {Array} hsl - hsl color(hue: 0 ~ 360, saturation: 0 ~ 1, lightness: 0 ~ 1)
* @return {Array} rgb color
* @example
console.log(hslToRGB([150, 0.5, 0.4]));
// [51, 153, 102]
*/

function hslToRGB(hsl) {
  var h = hsl[0];
  var s = hsl[1];
  var l = hsl[2];

  if (h < 0) {
    h += Math.floor((Math.abs(h) + 360) / 360) * 360;
  }

  h %= 360;
  var c = (1 - Math.abs(2 * l - 1)) * s;
  var x = c * (1 - Math.abs(h / 60 % 2 - 1));
  var m = l - c / 2;
  var rgb;

  if (h < 60) {
    rgb = [c, x, 0];
  } else if (h < 120) {
    rgb = [x, c, 0];
  } else if (h < 180) {
    rgb = [0, c, x];
  } else if (h < 240) {
    rgb = [0, x, c];
  } else if (h < 300) {
    rgb = [x, 0, c];
  } else if (h < 360) {
    rgb = [c, 0, x];
  }

  var result = [Math.round((rgb[0] + m) * 255), Math.round((rgb[1] + m) * 255), Math.round((rgb[2] + m) * 255)];

  if (hsl.length > 3) {
    result[3] = hsl[3];
  }

  return result;
}

/**
* @namespace
* @name Property
*/
/**
* divide text by space.
* @memberof Property
* @function splitSpace
* @param {String} text - text to divide
* @return {Array} divided texts
* @example
console.log(splitSpace("a b c d e f g"));
// ["a", "b", "c", "d", "e", "f", "g"]
console.log(splitSpace("'a,b' c 'd,e' f g"));
// ["'a,b'", "c", "'d,e'", "f", "g"]
*/

function splitSpace(text) {
  // divide comma(,)
  var matches = text.match(/("[^"]*")|('[^']*')|([^\s()]*(?:\((?:[^()]*|\([^()]*\))*\))[^\s()]*)|\S+/g);
  return matches || [];
}
/**
* divide text by comma.
* @memberof Property
* @function splitComma
* @param {String} text - text to divide
* @return {Array} divided texts
* @example
console.log(splitComma("a,b,c,d,e,f,g"));
// ["a", "b", "c", "d", "e", "f", "g"]
console.log(splitComma("'a,b',c,'d,e',f,g"));
// ["'a,b'", "c", "'d,e'", "f", "g"]
*/

function splitComma(text) {
  // divide comma(,)
  // "[^"]*"|'[^']*'
  var matches = text.match(/("[^"]*"|'[^']*'|[^,\s()]*\((?:[^()]*|\([^()]*\))*\)[^,\s()]*|[^,])+/g);
  return matches ? matches.map(function (str) {
    return str.trim();
  }) : [];
}
function splitStyle(str) {
  var _a;

  var properties = str.split(";");
  var length = properties.length;
  var obj = [];

  for (var i = 0; i < length; ++i) {
    var matches = /([^:]*):([\S\s]*)/g.exec(properties[i]);

    if (!matches || matches.length < 3 || !matches[1]) {
      continue;
    }

    obj.push((_a = {}, _a[matches[1].trim()] = toPropertyObject(matches[2].trim()), _a));
  }

  return obj;
}
/**
* convert array to PropertyObject[type=color].
* default model "rgba"
* @memberof Property
* @function arrayToColorObject
* @param {Array|PropertyObject} value ex) [0, 0, 0, 1]
* @return {PropertyObject} PropertyObject[type=color]
* @example
arrayToColorObject([0, 0, 0])
// => PropertyObject(type="color", model="rgba", value=[0, 0, 0, 1], separator=",")
*/

function arrayToColorObject(arr) {
  var model = RGBA;

  if (arr.length === 3) {
    arr[3] = 1;
  }

  return new PropertyObject(arr, {
    model: model,
    separator: ",",
    type: "color",
    prefix: model + "(",
    suffix: ")"
  });
}
/**
    * convert text with parentheses to PropertyObject[type=color].
    * If the values are not RGBA model, change them RGBA mdoel.
    * @memberof Property
    * @function toColorObject
    * @param {String|PropertyObject} value - color value "rgba(0,0,0,1)"
    * @return {PropertyObject} PropertyObject[type=color]
    * @example
toColorObject("rgba(0, 0, 0,1)")
// => PropertyObject(type="color", model="rgba", value=[0, 0, 0,1], separator=",")
*/

function toColorObject(value) {
  var colorObject;

  if (value instanceof PropertyObject) {
    colorObject = value;
  } else if (isArray(value)) {
    colorObject = arrayToColorObject(value);
  } else if (isString(value)) {
    return stringToColorObject(value);
  }

  var colorArray = colorObject.value;
  var length = colorArray.length;

  if (length === 4) {
    colorArray[3] = parseFloat(colorArray[3]);
  } else if (length === 3) {
    colorArray[3] = 1;
  }

  colorObject.setOptions({
    type: "color"
  });
  var colorModel = colorObject.getOption("model").toLowerCase(); // rgb hsl model to CHANGE rgba hsla
  // string -> number

  if (colorModel === "rgb") {
    colorObject.setOptions({
      type: "color",
      model: RGBA,
      prefix: RGBA + "(",
      suffix: ")"
    });
  }

  switch (colorModel) {
    case "rgb":
    case RGBA:
      for (var i = 0; i < 3; ++i) {
        colorArray[i] = parseInt(colorArray[i], 10);
      }

      break;

    case "hsl":
    case "hsla":
      for (var i = 1; i < 3; ++i) {
        if (colorArray[i].indexOf("%") !== -1) {
          colorArray[i] = parseFloat(colorArray[i]) / 100;
        }
      } // hsl, hsla to rgba


      colorArray = hslToRGB(colorArray);
      return arrayToColorObject(colorArray);

    default:
  }

  return colorObject;
}
/**
* convert text with parentheses to object.
* @memberof Property
* @function stringToBracketObject
* @param {String} value ex) "rgba(0,0,0,1)"
* @return {PropertyObject} PropertyObject
* @example
stringToBracketObject("abcde(0, 0, 0,1)")
// => PropertyObject(model="abcde", value=[0, 0, 0,1], separator=",")
*/

function stringToBracketObject(value) {
  // [prefix, value, other]
  var matches = /([^(]*)\(([\s\S]*)\)([\s\S]*)/g.exec(value);

  if (!matches || matches.length < 4) {
    return value;
  }

  var model = matches[1] || "";
  var text = matches[2];
  var prefix = model + "(";
  var suffix = ")" + matches[3];
  var separator = ",";
  var values; // divide comma(,)

  var obj = toPropertyObject(text);

  if (obj instanceof PropertyObject) {
    separator = obj.getOption("separator");
    values = obj.value;
    prefix += obj.getOption("prefix");
    suffix = obj.getOption("suffix") + suffix;
  } else {
    values = [text];
  }

  var result = new PropertyObject(values, {
    separator: separator,
    model: model,
    prefix: prefix,
    suffix: suffix
  });

  if (COLOR_MODELS.indexOf(model) !== -1) {
    return toColorObject(result);
  } else {
    return result;
  }
}
function arrayToPropertyObject(arr, separator) {
  return new PropertyObject(arr, {
    type: "array",
    separator: separator
  });
}
/**
* convert text with parentheses to PropertyObject[type=color].
* If the values are not RGBA model, change them RGBA mdoel.
* @memberof Property
* @function stringToColorObject
* @param {String|PropertyObject} value ex) "rgba(0,0,0,1)"
* @return {PropertyObject} PropertyObject[type=color]
* @example
stringToColorObject("rgba(0, 0, 0,1)")
// => PropertyObject(type="color", model="rgba", value=[0, 0, 0,1], separator=",")
*/

function stringToColorObject(value) {
  var colorArray;

  if (value.charAt(0) === "#") {
    if (value.length === 4) {
      colorArray = hexToRGB(hex3to6(value));
    } else {
      colorArray = hexToRGB(value);
    }

    return arrayToColorObject(colorArray);
  } else if (value.indexOf("(") !== -1) {
    // in bracket.
    return stringToBracketObject(value);
  } else {
    throw new Error("Invalid Format : Not a Color - " + value);
  }
}
/**
* convert CSS Value to PropertyObject
* @memberof Property
* @function toPropertyObject
* @param {String} value it's text contains the array.
* @return {String} Not Array, Not Separator, Only Number & Unit
* @return {PropertyObject} Array with Separator.
* @see referenced regular expression {@link http://stackoverflow.com/questions/20215440/parse-css-gradient-rule-with-javascript-regex}
* @example
toPropertyObject("1px solid #000");
// => PropertyObject(["1px", "solid", rgba(0, 0, 0, 1)])
*/

function toPropertyObject(value) {
  if (!isString(value)) {
    if (Array.isArray(value)) {
      return arrayToPropertyObject(value, ",");
    }

    return value;
  }

  var values = splitComma(value);

  if (values.length > 1) {
    return arrayToPropertyObject(values.map(function (v) {
      return toPropertyObject(v);
    }), ",");
  }

  values = splitSpace(value);

  if (values.length > 1) {
    return arrayToPropertyObject(values.map(function (v) {
      return toPropertyObject(v);
    }), " ");
  }

  values = /^(['"])([^'"]*)(['"])$/g.exec(value);

  if (values && values[1] === values[3]) {
    // Quotes
    return new PropertyObject([toPropertyObject(values[2])], {
      prefix: values[1],
      suffix: values[1]
    });
  } else if (value.indexOf("(") !== -1) {
    // color
    return stringToBracketObject(value);
  } else if (value.charAt(0) === "#") {
    return stringToColorObject(value);
  }

  return value;
}
function toObject(object, result) {
  if (result === void 0) {
    result = {};
  }

  var model = object.getOption("model");

  if (model) {
    object.setOptions({
      model: "",
      suffix: "",
      prefix: ""
    });
    var value = object.size() > 1 ? object : object.get(0);
    result[model] = value;
  } else {
    object.forEach(function (obj) {
      return toObject(obj, result);
    });
  }

  return result;
}

function toInnerProperties(obj) {
  if (!obj) {
    return "";
  }

  var arrObj = [];

  for (var name in obj) {
    arrObj.push(name.replace(/\d/g, "") + "(" + obj[name] + ")");
  }

  return arrObj.join(" ");
}

function isPropertyObject(value) {
  return value instanceof PropertyObject;
}
/* eslint-disable */


function clone(target, toValue) {
  if (toValue === void 0) {
    toValue = false;
  }

  return merge({}, target, toValue);
}

function merge(to, from, toValue) {
  if (toValue === void 0) {
    toValue = false;
  }

  for (var name in from) {
    var value = from[name];
    var type = getType(value);

    if (type === PROPERTY) {
      to[name] = toValue ? value.toValue() : value.clone();
    } else if (type === FUNCTION) {
      to[name] = toValue ? getValue([name], value()) : value;
    } else if (type === "array") {
      to[name] = value.slice();
    } else if (type === "object") {
      if (isObject(to[name]) && !isPropertyObject(to[name])) {
        merge(to[name], value, toValue);
      } else {
        to[name] = clone(value, toValue);
      }
    } else {
      to[name] = from[name];
    }
  }

  return to;
}
/* eslint-enable */


function getValue(names, value) {
  var type = getType(value);

  if (type === PROPERTY) {
    return value.toValue();
  } else if (type === FUNCTION) {
    if (names[0] !== TIMING_FUNCTION) {
      return getValue(names, value());
    }
  } else if (type === "object") {
    return clone(value, true);
  }

  return value;
}
/**
* Animation's Frame
* @class Scene.Frame
* @param {Object} properties - properties
* @example
const frame = new Scene.Frame({
    display: "none"
    transform: {
        translate: "50px",
        scale: "5, 5",
    }
});
 */


var Frame =
/*#__PURE__*/
function () {
  function Frame(properties) {
    if (properties === void 0) {
      properties = {};
    }

    this.properties = {};
    this.set(properties);
  }
  /**
    * get property value
    * @method Scene.Frame#get
    * @param {...Number|String|Scene.PropertyObject} args - property name or value
    * @example
    frame.get("display") // => "none", "block", ....
    frame.get("transform", "translate") // => "10px,10px"
    */


  var __proto = Frame.prototype;

  __proto.get = function () {
    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    var value = this.raw.apply(this, args);
    return getValue(args[0] in ALIAS ? ALIAS[args[0]] : args, value);
  };

  __proto.raw = function () {
    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    var properties = this.properties;
    var params = args[0] in ALIAS ? ALIAS[args[0]] : args;
    var length = params.length;

    for (var i = 0; i < length; ++i) {
      if (!isObject(properties)) {
        return undefined;
      }

      properties = properties[params[i]];
    }

    return properties;
  };
  /**
    * remove property value
    * @method Scene.Frame#remove
    * @param {...String} args - property name
    * @return {Scene.Frame} An instance itself
    * @example
    frame.remove("display")
    */


  __proto.remove = function () {
    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    var properties = this.properties;
    var params = args[0] in ALIAS ? ALIAS[args[0]] : args;
    var length = params.length;

    if (!length) {
      return this;
    }

    for (var i = 0; i < length - 1; ++i) {
      if (!isObject(properties)) {
        return this;
      }

      properties = properties[params[i]];
    }

    delete properties[params[length - 1]];
    return this;
  };
  /**
    * set property
    * @method Scene.Frame#set
    * @param {...Number|String|Scene.PropertyObject} args - property names or values
    * @return {Scene.Frame} An instance itself
    * @example
  // one parameter
  frame.set({
    display: "none",
    transform: {
        translate: "10px, 10px",
        scale: "1",
    },
    filter: {
        brightness: "50%",
        grayscale: "100%"
    }
  });
   // two parameters
  frame.set("transform", {
    translate: "10px, 10px",
    scale: "1",
  });
   // three parameters
  frame.set("transform", "translate", "50px");
    */


  __proto.set = function () {
    var _this = this;

    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    var length = args.length;
    var params = args.slice(0, -1);
    var value = args[length - 1];

    if (params[0] in ALIAS) {
      this._set(ALIAS[params[0]], value);
    } else if (length === 2 && isArray(params[0])) {
      this._set(params[0], value);
    } else if (isObject(value)) {
      if (isArray(value)) {
        this._set(params, value);
      } else if (isPropertyObject(value)) {
        if (isRole(params)) {
          this.set.apply(this, params.concat([toObject(value)]));
        } else {
          this._set(params, value);
        }
      } else if (value instanceof Frame) {
        this.merge(value);
      } else {
        for (var name in value) {
          this.set.apply(this, params.concat([name, value[name]]));
        }
      }
    } else if (isString(value)) {
      if (isRole(params)) {
        var obj = toPropertyObject(value);

        if (isObject(obj)) {
          this.set.apply(this, params.concat([obj]));
        }

        return this;
      } else {
        var styles = splitStyle(value);
        styles.forEach(function (style) {
          _this.set.apply(_this, params.concat([style]));
        });

        if (styles.length) {
          return this;
        }
      }

      this._set(params, value);
    } else {
      this._set(params, value);
    }

    return this;
  };
  /**
    * check that has property.
    * @method Scene.Frame#has
    * @param {...String} args - property name
    * @example
    frame.has("property", "display") // => true or false
    */


  __proto.has = function () {
    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    var properties = this.properties;
    var params = args[0] in ALIAS ? ALIAS[args[0]] : args;
    var length = params.length;

    if (!length) {
      return false;
    }

    for (var i = 0; i < length; ++i) {
      if (!isObject(properties) || !(params[i] in properties)) {
        return false;
      }

      properties = properties[params[i]];
    }

    return true;
  };
  /**
    * clone frame.
    * @method Scene.Frame#clone
    * @return {Scene.Frame} An instance of clone
    * @example
    frame.clone();
    */


  __proto.clone = function () {
    var frame = new Frame();
    frame.merge(this);
    return frame;
  };
  /**
    * merge one frame to other frame.
    * @method Scene.Frame#merge
    * @param {Scene.Frame} frame - target frame.
    * @return {Scene.Frame} An instance itself
    * @example
    frame.merge(frame2);
    */


  __proto.merge = function (frame) {
    var properties = this.properties;
    var frameProperties = frame.properties;

    if (!frameProperties) {
      return this;
    }

    merge(properties, frameProperties);
    return this;
  };

  __proto.toObject = function () {
    return clone(this.properties, true);
  };
  /**
    * Specifies an css object that coverted the frame.
    * @method Scene.Frame#toCSSObject
    * @return {object} cssObject
    */


  __proto.toCSSObject = function () {
    var properties = this.toObject();
    var cssObject = {};

    for (var name in properties) {
      if (isRole([name], true)) {
        continue;
      }

      var value = properties[name];

      if (name === TIMING_FUNCTION) {
        cssObject[TIMING_FUNCTION.replace("animation", ANIMATION)] = (isString(value) ? value : value.easingName) || "initial";
        continue;
      }

      cssObject[name] = value;
    }

    var transform = toInnerProperties(properties.transform);
    var filter = toInnerProperties(properties.filter);
    TRANSFORM && transform && (cssObject[TRANSFORM] = transform);
    FILTER && filter && (cssObject[FILTER] = filter);
    return cssObject;
  };
  /**
    * Specifies an css text that coverted the frame.
    * @method Scene.Frame#toCSS
    * @return {string} cssText
    */


  __proto.toCSS = function () {
    var cssObject = this.toCSSObject();
    var cssArray = [];

    for (var name in cssObject) {
      cssArray.push(name + ":" + cssObject[name] + ";");
    }

    return cssArray.join("");
  };

  __proto._set = function (args, value) {
    var properties = this.properties;
    var length = args.length;

    for (var i = 0; i < length - 1; ++i) {
      var name = args[i];
      !(name in properties) && (properties[name] = {});
      properties = properties[name];
    }

    if (!length) {
      return;
    }

    properties[args[length - 1]] = isString(value) ? toPropertyObject(value) : value;
  };

  return Frame;
}();

function getNames(names, stack) {
  var arr = [];

  for (var name in names) {
    stack.push(name);

    if (isObject(names[name])) {
      arr = arr.concat(getNames(names[name], stack));
    } else {
      arr.push(stack.slice());
    }

    stack.pop();
  }

  return arr;
}

function updateFrame(names, properties) {
  for (var name in properties) {
    var value = properties[name];

    if (!isObject(value) || isArray(value) || value instanceof PropertyObject) {
      names[name] = true;
      continue;
    }

    if (!isObject(names[name])) {
      names[name] = {};
    }

    updateFrame(names[name], properties[name]);
  }
}
/**
* a list of objects in chronological order.
* @memberof Scene
*/


var Keyframes =
/*#__PURE__*/
function () {
  /**
     */
  function Keyframes() {
    this.times = [];
    this.items = {};
    this.names = {};
  }
  /**
    * A list of names
    * @return {string[][]} names
    * @example
  keyframes.getNames(); // [["a"], ["transform", "translate"], ["transform", "scale"]]
    */


  var __proto = Keyframes.prototype;

  __proto.getNames = function () {
    var names = this.names;
    return getNames(names, []);
  };
  /**
    * Check if keyframes has propery's name
    * @param {...string[]} name - property's time
    * @return {Boolean} true: if has property, false: not
    * @example
  keyframes.hasName("transform", "translate"); // true or not
    */


  __proto.hasName = function () {
    var args = [];

    for (var _i = 0; _i < arguments.length; _i++) {
      args[_i] = arguments[_i];
    }

    return isInProperties(this.names, args, true);
  };
  /**
     * update property names used in frames.
     * @return {Scene.Keyframes} An instance itself
     */


  __proto.update = function () {
    var items = this.items;

    for (var time in items) {
      this.updateFrame(items[time]);
    }

    return this;
  };
  /**
     * executes a provided function once for each scene item.
     * @param {Function} callback Function to execute for each element, taking three arguments
     * @param {Scene.Frame} [callback.item] The value of the item being processed in the keyframes.
     * @param {string} [callback.time] The time of the item being processed in the keyframes.
     * @param {object} [callback.items] The object that forEach() is being applied to.
     * @return {Scene.Keyframes} An instance itself
     */


  __proto.forEach = function (callback) {
    var times = this.times;
    var items = this.items;
    times.forEach(function (time) {
      callback(items[time], time, items);
    });
  };
  /**
    * update property names used in frame.
    * @param {Scene.Frame} [frame] - frame of that time.
    * @return {Scene.Keyframes} An instance itself
    * @example
  keyframes.updateFrame(frame);
    */


  __proto.updateFrame = function (frame) {
    if (!frame) {
      return this;
    }

    var properties = frame.properties;
    var names = this.names;
    updateFrame(names, properties);
    return this;
  };
  /**
     * Get how long an animation should take to complete one cycle.
     * @return {number} duration
     */


  __proto.getDuration = function () {
    var times = this.times;
    return times.length === 0 ? 0 : times[times.length - 1];
  };
  /**
     * Set how long an animation should take to complete one cycle.
     * @param {number} duration - duration
     * @return {Scene.Keyframes} An instance itself.
     */


  __proto.setDuration = function (duration, originalDuration) {
    if (originalDuration === void 0) {
      originalDuration = this.getDuration();
    }

    var ratio = duration / originalDuration;

    var _a = this,
        times = _a.times,
        items = _a.items;

    var obj = {};
    this.times = times.map(function (time) {
      var time2 = toFixed(time * ratio);
      obj[time2] = items[time];
      return time2;
    });
    this.items = obj;
  };
  /**
     * Set how much time you want to push ahead.
     * @param {number} time - time
     * @return {Scene.Keyframes} An instance itself.
     */


  __proto.unshift = function (time) {
    var _a = this,
        times = _a.times,
        items = _a.items;

    var obj = {};
    this.times = times.map(function (t) {
      var time2 = toFixed(time + t);
      obj[time2] = items[t];
      return time2;
    });
    this.items = obj;
    return this;
  };
  /**
    * get size of list
    * @return {Number} length of list
    */


  __proto.size = function () {
    return this.times.length;
  };
  /**
    * add object in list
    * @param {Number} time - frame's time
    * @param {Object} object - target
    * @return {Scene.Keyframes} An instance itself
    */


  __proto.add = function (time, object) {
    this.items[time] = object;
    this.addTime(time);
    return this;
  };
  /**
    * Check if keyframes has object at that time.
    * @param {Number} time - object's time
    * @return {Boolean} true: if has time, false: not
    */


  __proto.has = function (time) {
    return time in this.items;
  };
  /**
    * get object at that time.
    * @param {Number} time - object's time
    * @return {Object} object at that time
    */


  __proto.get = function (time) {
    return this.items[time];
  };
  /**
    * remove object at that time.
    * @param {Number} time - object's time
    * @return {Keyframes} An instance itself
    */


  __proto.remove = function (time) {
    var items = this.items;
    delete items[time];
    this.removeTime(time);
    return this;
  };

  __proto.addTime = function (time) {
    var times = this.times;
    var length = times.length;
    var pushIndex = length;

    for (var i = 0; i < length; ++i) {
      // if time is smaller than times[i], add time to index
      if (time === times[i]) {
        return this;
      } else if (time < times[i]) {
        pushIndex = i;
        break;
      }
    }

    this.times.splice(pushIndex, 0, time);
    return this;
  };

  __proto.removeTime = function (time) {
    var index = this.times.indexOf(time);

    if (index > -1) {
      this.times.splice(index, 1);
    }

    return this;
  };

  return Keyframes;
}();

/**
* @namespace
* @name Dot
*/
/**
* The dot product of Arrays
* @memberof Dot
* @function dotArray
* @param {Array} a1 value1
* @param {Array} a2 value2
* @param {Number} b1 b1 ratio
* @param {Number} b2 b2 ratio
* @return {Array|Object} Array.
* @example
dotArray([0, 0, 0, 1],[50, 50, 50, 1],0.5, 0.5);
// => [25, 25, 25, 1]
*/

function dotArray(a1, a2, b1, b2) {
  if (b2 === 0) {
    return a2;
  }

  if (!isArray(a2)) {
    return a1;
  }

  var length = a2.length;
  return a1.map(function (v1, i) {
    if (i >= length) {
      return v1;
    } else {
      return dot(v1, a2[i], b1, b2);
    }
  });
}
/**
* The dot product of PropertyObject(type=color)
* If the values are not RGBA model, change them RGBA mdoel.
* @memberof Dot
* @function dotColor
* @param {PropertyObject} a1 value1
* @param {PropertyObject} a2 value2
* @param {Number} b1 b1 ratio
* @param {Number} b2 b2 ratio
* @return {PropertyObject} PropertyObject(type=color).
* @example
var colorObject = ......; //PropertyObject(type=color, model="rgba", value=[254, 254, 254, 1]);
dotColor("#000",  colorObject, 0.5, 0.5);
// "#000" => PropertyObject(type=color, model="rgba", value=[0, 0, 0, 1]);
// return => PropertyObject(type=color, model="rgba", value=[127, 127, 127, 1]);
*/

function dotColor(color1, color2, b1, b2) {
  if (b2 === 0) {
    return color2;
  } // convert array to PropertyObject(type=color)


  var value1 = color1.value;
  var value2 = color2.value; // If the model name is not same, the inner product is impossible.

  var model1 = color1.getOption("model");
  var model2 = color2.getOption("model");

  if (model1 !== model2) {
    // It is recognized as a string.
    return dot(color1.toValue(), color2.toValue(), b1, b2);
  }

  if (value1.length === 3) {
    value1[3] = 1;
  }

  if (value2.length === 3) {
    value2[3] = 1;
  }

  var v = dotArray(value1, value2, b1, b2);
  var colorModel = model1;

  for (var i = 0; i < 3; ++i) {
    v[i] = parseInt(v[i], 10);
  }

  var object = new PropertyObject(v, {
    type: "color",
    model: colorModel,
    prefix: colorModel + "(",
    suffix: ")"
  });
  return object;
}
/**
* The dot product of Objects
* @memberof Dot
* @function dotObject
* @param {PropertyObject} a1 value1
* @param {PropertyObject} a2 value2
* @param {Number} b1 b1 ratio
* @param {Number} b2 b2 ratio
* @return {PropertyObject} Array with Separator.
* @example
dotObject(PropertyObject(["1px", "solid", rgba(0, 0, 0, 1)]),
PropertyObject(["9px", "solid", rgba(50, 50, 50, 1)]),
0.5, 0.5);
// => PropertyObject(["5px", "solid", rgba(25, 25, 25, 1)])
*/

function dotObject(a1, a2, b1, b2) {
  var a1Type = a1.getOption("type");

  if (a1Type === "color") {
    return dotColor(a1, a2, b1, b2);
  }

  var value1 = a1.value;
  var value2 = a2.value;
  var arr = dotArray(value1, value2, b1, b2);
  return new PropertyObject(arr, {
    type: a1Type,
    separator: a1.getOption("separator") || a2.getOption("separator"),
    prefix: a1.getOption("prefix") || a2.getOption("prefix"),
    suffix: a1.getOption("suffix") || a2.getOption("suffix"),
    model: a1.getOption("model") || a2.getOption("model")
  });
}
/**
* The dot product of a1 and a2 for the b1 and b2.
* @memberof Dot
* @function dot
* @param {String|Number|PropertyObject} a1 value1
* @param {String|Number|PropertyObject} a2 value2
* @param {Number} b1 b1 ratio
* @param {Number} b2 b2 ratio
* @return {String} Not Array, Not Separator, Only Number & Unit
* @return {PropertyObject} Array with Separator.
* @example
dot(1, 3, 0.3, 0.7);
// => 1.6
*/

function dot(a1, a2, b1, b2) {
  if (b2 === 0) {
    return a2;
  } else if (b1 === 0 || b1 + b2 === 0) {
    // prevent division by zero.
    return a1;
  } // dot Object


  var type1 = getType(a1);
  var type2 = getType(a2);
  var isFunction1 = type1 === FUNCTION;
  var isFunction2 = type2 === FUNCTION;

  if (isFunction1 || isFunction2) {
    return function () {
      return dot(isFunction1 ? toPropertyObject(a1()) : a1, isFunction2 ? toPropertyObject(a2()) : a2, b1, b2);
    };
  } else if (type1 === type2) {
    if (type1 === PROPERTY) {
      return dotObject(a1, a2, b1, b2);
    } else if (type1 === "array") {
      return dotArray(a1, a2, b1, b2);
    } else if (type1 !== "value") {
      return a1;
    }
  } else {
    return a1;
  } // split number and unit of the value.


  var r1 = b1 / (b1 + b2);
  var r2 = 1 - r1;
  var v1 = splitUnit("" + a1);
  var v2 = splitUnit("" + a2);
  var v; // 숫자가 아닐경우 첫번째 값을 반환 b2가 0일경우 두번째 값을 반환

  if (isNaN(v1.value) || isNaN(v2.value)) {
    return a1;
  } else {
    v = v1.value * r2 + v2.value * r1;
  }

  var prefix = v1.prefix || v2.prefix;
  var unit = v1.unit || v2.unit;

  if (!prefix && !unit) {
    return v;
  }

  return prefix + v + unit;
}
function dotValue(time, prevTime, nextTime, prevValue, nextValue, easing) {
  if (time === prevTime) {
    return prevValue;
  } else if (time === nextTime) {
    return nextValue;
  } else if (!easing) {
    return dot(prevValue, nextValue, time - prevTime, nextTime - time);
  }

  var ratio = easing((time - prevTime) / (nextTime - prevTime));
  var value = dot(prevValue, nextValue, ratio, 1 - ratio);
  return value;
}

function hasClass(element, className) {
  if (element.classList) {
    return element.classList.contains(className);
  }

  return !!element.className.match(new RegExp("(\\s|^)" + className + "(\\s|$)"));
}
function addClass(element, className) {
  if (element.classList) {
    element.classList.add(className);
  } else {
    element.className += " " + className;
  }
}
function removeClass(element, className) {
  if (element.classList) {
    element.classList.remove(className);
  } else {
    var reg = new RegExp("(\\s|^)" + className + "(\\s|$)");
    element.className = element.className.replace(reg, " ");
  }
}
function fromCSS(elements, properties) {
  if (!elements || !properties || !properties.length) {
    return {};
  }

  var element;

  if (elements instanceof Element) {
    element = elements;
  } else if (elements.length) {
    element = elements[0];
  } else {
    return {};
  }

  var cssObject = {};
  var styles = window.getComputedStyle(element);
  var length = properties.length;

  for (var i = 0; i < length; ++i) {
    cssObject[properties[i]] = styles[properties[i]];
  }

  return cssObject;
}

function toId(text) {
  return text.match(/[0-9a-zA-Z]+/g).join("");
}

function makeId(selector) {
  for (;;) {
    var id = "" + Math.floor(Math.random() * 100000);

    if (!selector) {
      return id;
    }

    var checkElement = document.querySelector("[data-scene-id=\"" + id + "\"]");

    if (!checkElement) {
      return id;
    }
  }
}

function makeAnimationProperties(properties) {
  var cssArray = [];

  for (var name in properties) {
    cssArray.push(ANIMATION + "-" + decamelize(name) + " : " + properties[name] + ";");
  }

  return cssArray.join("");
}
/**
* manage Frame Keyframes and play keyframes.
* @memberof Scene
* @extends Scene.Animator
* @example
const item = new Scene.SceneItem({
    0: {
        display: "none",
    },
    1: {
        display: "block",
        opacity: 0,
    },
    2: {
        opacity: 1,
    }
});
*/


var SceneItem =
/*#__PURE__*/
function (_super) {
  __extends(SceneItem, _super);
  /**
    * @param {Object} [properties] - properties
    * @param {AnimatorOptions} [options] - options
    * @example
    const item = new Scene.SceneItem({
        0: {
            display: "none",
        },
        1: {
            display: "block",
            opacity: 0,
        },
        2: {
            opacity: 1,
        }
    });
     */


  function SceneItem(properties, options) {
    var _this = _super.call(this) || this;

    _this.keyframes = new Keyframes();
    _this.elements = [];

    _this.load(properties, options);

    return _this;
  }

  var __proto = SceneItem.prototype;

  __proto.getDuration = function () {
    return Math.max(this.state[DURATION], this.keyframes.getDuration());
  };

  __proto.setDuration = function (duration) {
    if (duration === 0) {
      return this;
    }

    var originalDuration = this.getDuration();

    if (originalDuration > 0) {
      this.keyframes.setDuration(duration, originalDuration);
    }

    _super.prototype.setDuration.call(this, toFixed(duration));

    return this;
  };
  /**
    * set the unique indicator of the item.
    * @method Scene.SceneItem#setId
    * @param {String} [id] - the indicator of the item.
    * @return {Scene.SceneItem} An instance itself
    * @example
  const item = new SceneItem();
   item.setId("item");
  console.log(item.getId()); // item
    */


  __proto.setId = function (id) {
    var elements = this.elements;
    var length = elements.length;
    this.setState({
      id: id || makeId(!!length)
    });
    var sceneId = toId(this.getId());
    this.options.selector || (this.options.selector = "[data-scene-id=\"" + sceneId + "\"]");

    if (!length) {
      return this;
    }

    for (var i = 0; i < length; ++i) {
      elements[i].setAttribute("data-scene-id", sceneId);
    }

    return this;
  };
  /**
    * Specifies the unique indicator of the item.
    * @method Scene.SceneItem#getId
    * @return {String} the indicator of the item.
    * @example
  const item = scene.newItem("item");
  console.log(item.getId()); // item
    */


  __proto.getId = function () {
    return this.state.id;
  };
  /**
    * Set properties to the sceneItem at that time
    * @method Scene.SceneItem#set
    * @param {Number} time - time
    * @param {...String|Object} [properties] - property names or values
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.set(0, "a", "b") // item.getFrame(0).set("a", "b")
  console.log(item.get(0, "a")); // "b"
    */


  __proto.set = function (time) {
    var _this = this;

    var args = [];

    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }

    if (isObject(time)) {
      this.load(time);
      return this;
    } else if (args[0]) {
      if (args[0] instanceof SceneItem) {
        var item = args[0];
        var delay = item.getDelay();
        var realTime_1 = this.getUnitTime(time) + delay;

        var _a = item.getAllTimes(!!delay || !this.hasFrame(time)),
            keys = _a.keys,
            values_1 = _a.values,
            frames_1 = _a.frames;

        var easing = this.getEasingName() !== item.getEasingName() ? item.getEasing() : 0;
        keys.forEach(function (t) {
          _this.set(realTime_1 + t, frames_1[values_1[t]]);
        });

        if (easing) {
          this.set(realTime_1 + keys[0], EASING, easing);
          this.set(realTime_1 + keys[keys.length - 1], EASING, "initial");
        }

        return this;
      } else if (args.length === 1 && isArray(args[0])) {
        args[0].forEach(function (item) {
          _this.set(time, item);
        });
        return this;
      }
    }

    var frame = this.newFrame(time);
    frame.set.apply(frame, args);
    this.updateFrame(frame);
    return this;
  };
  /**
    * Get properties of the sceneItem at that time
    * @param {Number} time - time
    * @param {...String|Object} args property's name or properties
    * @return {Number|String|Scene.PropertyObejct} property value
    * @example
  item.get(0, "a"); // item.getFrame(0).get("a");
  item.get(0, "transform", "translate"); // item.getFrame(0).get("transform", "translate");
    */


  __proto.get = function (time) {
    var args = [];

    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }

    var frame = this.getFrame(time);
    return frame && frame.get.apply(frame, args);
  };
  /**
    * remove properties to the sceneItem at that time
    * @param {Number} time - time
    * @param {...String|Object} [properties] - property names or values
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.remove(0, "a");
    */


  __proto.remove = function (time) {
    var args = [];

    for (var _i = 1; _i < arguments.length; _i++) {
      args[_i - 1] = arguments[_i];
    }

    var frame = this.getFrame(time);
    frame && frame.remove.apply(frame, args);
    this.update();
    return this;
  };
  /**
    * Append the item or object at the last time.
    * @param {SceneItem | object} item - the scene item or item object
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.append(new SceneItem({
    0: {
        opacity: 0,
    },
    1: {
        opacity: 1,
    }
  }));
  item.append({
    0: {
        opacity: 0,
    },
    1: {
        opacity: 1,
    }
  });
  item.set(item.getDuration(), {
    0: {
        opacity: 0,
    },
    1: {
        opacity: 1,
    }
  });
    */


  __proto.append = function (item) {
    this.set(this.getDuration(), item);
    return this;
  };
  /**
    * Push the front frames for the time and prepend the scene item or item object.
    * @param {SceneItem | object} item - the scene item or item object
    * @return {Scene.SceneItem} An instance itself
    */


  __proto.prepend = function (item) {
    if (item instanceof SceneItem) {
      var delay = item.getDelay();
      var duration = item.getIterationCount() === INFINITE ? item.getDuration() : item.getActiveDuration();
      var unshiftTime = duration + delay;
      var firstFrame = this.keyframes.get(0);

      if (firstFrame) {
        this.keyframes.remove(0);
      }

      this.keyframes.unshift(unshiftTime);
      this.set(0, item);
      this.set(unshiftTime + THRESHOLD, firstFrame);
    } else {
      this.prepend(new SceneItem(item));
    }

    return this;
  };
  /**
    * Specifies an element to synchronize items' keyframes.
    * @method Scene.SceneItem#setSelector
    * @param {string} selectors - Selectors to find elements in items.
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.setSelector("#id.class");
    */


  __proto.setSelector = function (selector) {
    this.options.selector = selector === true ? this.state.id : selector || "[data-scene-id=\"" + this.state.id + "\"]";
    this.setElement(document.querySelectorAll(this.options.selector));
    return this;
  };
  /**
    * Specifies an element to synchronize item's keyframes.
    * @method Scene.SceneItem#setElement
    * @param {Element|Array|string} elements - elements to synchronize item's keyframes.
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.setElement(document.querySelector("#id.class"));
  item.setElement(document.querySelectorAll(".class"));
    */


  __proto.setElement = function (elements) {
    if (!elements) {
      return this;
    }

    this.elements = elements instanceof Element ? [elements] : elements;
    this.setId(this.getId());
    return this;
  };
  /**
    * add css styles of items's element to the frame at that time.
    * @method Scene.SceneItem#setCSS
    * @param {Array} properties - elements to synchronize item's keyframes.
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.setElement(document.querySelector("#id.class"));
  item.setCSS(0, ["opacity"]);
  item.setCSS(0, ["opacity", "width", "height"]);
    */


  __proto.setCSS = function (time, properties) {
    this.set(time, fromCSS(this.elements, properties));
    return this;
  };

  __proto.animate = function (time, parentEasing) {
    _super.prototype.setTime.call(this, time, true);

    return this._animate(parentEasing);
  };

  __proto.setTime = function (time, isNumber, parentEasing) {
    _super.prototype.setTime.call(this, time, isNumber);

    this._animate(parentEasing);

    return this;
  };
  /**
    * update property names used in frames.
    * @method Scene.SceneItem#update
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.update();
    */


  __proto.update = function () {
    this.keyframes.update();
    return this;
  };
  /**
    * update property names used in frame.
    * @method Scene.SceneItem#updateFrame
    * @param {Scene.Frame} [frame] - frame of that time.
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.updateFrame(time, this.get(time));
    */


  __proto.updateFrame = function (frame) {
    this.keyframes.updateFrame(frame);
    return this;
  };
  /**
    * Create and add a frame to the sceneItem at that time
    * @method Scene.SceneItem#newFrame
    * @param {Number} time - frame's time
    * @return {Scene.Frame} Created frame.
    * @example
  item.newFrame(time);
    */


  __proto.newFrame = function (time) {
    var frame = this.getFrame(time);

    if (frame) {
      return frame;
    }

    frame = new Frame();
    this.setFrame(time, frame);
    return frame;
  };
  /**
    * Add a frame to the sceneItem at that time
    * @method Scene.SceneItem#setFrame
    * @param {Number} time - frame's time
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.setFrame(time, frame);
    */


  __proto.setFrame = function (time, frame) {
    this.keyframes.add(this.getUnitTime(time), frame);
    this.keyframes.update();
    return this;
  };
  /**
    * get sceneItem's frame at that time
    * @method Scene.SceneItem#getFrame
    * @param {Number} time - frame's time
    * @return {Scene.Frame} sceneItem's frame at that time
    * @example
  const frame = item.getFrame(time);
    */


  __proto.getFrame = function (time) {
    return this.keyframes.get(this.getUnitTime(time));
  };
  /**
    * check if the item has a frame at that time
    * @method Scene.SceneItem#hasFrame
    * @param {Number} time - frame's time
    * @return {Boolean} true: the item has a frame // false: not
    * @example
  if (item.hasFrame(10)) {
    // has
  } else {
    // not
  }
    */


  __proto.hasFrame = function (time) {
    return this.keyframes.has(this.getUnitTime(time));
  };
  /**
    * remove sceneItem's frame at that time
    * @method Scene.SceneItem#removeFrame
    * @param {Number} time - frame's time
    * @return {Scene.SceneItem} An instance itself
    * @example
  item.removeFrame(time);
    */


  __proto.removeFrame = function (time) {
    var keyframes = this.keyframes;
    keyframes.remove(time);
    keyframes.update();
    return this;
  };
  /**
    * Copy frame of the previous time at the next time.
    * @method Scene.SceneItem#copyFrame
    * @param {number|string|object} fromTime - the previous time
    * @param {number} toTime - the next time
    * @return {Scene.SceneItem} An instance itself
    * @example
  // getFrame(0) equal getFrame(1)
  item.copyFrame(0, 1);
    */


  __proto.copyFrame = function (fromTime, toTime) {
    if (isObject(fromTime)) {
      for (var time in fromTime) {
        this.copyFrame(time, fromTime[time]);
      }

      return this;
    }

    var frame = this.getFrame(fromTime);

    if (!frame) {
      return this;
    }

    var copyFrame = frame.clone();
    this.setFrame(toTime, copyFrame);
    return this;
  };
  /**
    * merge frame of the previous time at the next time.
    * @method Scene.SceneItem#mergeFrame
    * @param {number|string|object} fromTime - the previous time
    * @param {number|string} toTime - the next time
    * @return {Scene.SceneItem} An instance itself
    * @example
  // getFrame(1) contains getFrame(0)
  item.merge(0, 1);
    */


  __proto.mergeFrame = function (fromTime, toTime) {
    if (isObject(fromTime)) {
      for (var time in fromTime) {
        this.mergeFrame(time, fromTime[time]);
      }

      return this;
    }

    var frame = this.getFrame(fromTime);

    if (!frame) {
      return this;
    }

    var toFrame = this.newFrame(toTime);
    toFrame.merge(frame);
    return this;
  };
  /**
    * Get frame of the current time
    * @method Scene.SceneItem#getNowFrame
    * @param {Number} time - the current time
    * @param {function} easing - the speed curve of an animation
    * @return {Scene.Frame} frame of the current time
    * @example
  let item = new Scene.SceneItem({
    0: {
        display: "none",
    },
    1: {
        display: "block",
        opacity: 0,
    },
    2: {
        opacity: 1,
    }
  });
  // opacity: 0.7; display:"block";
  const frame = item.getNowFrame(1.7);
    */


  __proto.getNowFrame = function (time, easing) {
    var _this = this;

    var frame = new Frame();
    var names = this.keyframes.getNames();

    var _a = this._getNearTimeIndex(time),
        left = _a.left,
        right = _a.right;

    var realEasing = this._getEasing(time, left, right, this.getEasing() || easing);

    names.forEach(function (properties) {
      var value = _this._getNowValue(time, left, right, properties, realEasing);

      if (isUndefined(value)) {
        return;
      }

      frame.set(properties, value);
    });
    return frame;
  };

  __proto.load = function (properties, options) {
    if (properties === void 0) {
      properties = {};
    }

    if (options === void 0) {
      options = properties.options;
    }

    if (isArray(properties)) {
      var length = properties.length;

      for (var i = 0; i < length; ++i) {
        var time = length === 1 ? 0 : this.getUnitTime(i / (length - 1) * 100 + "%");
        this.set(time, properties[i]);
      }
    } else if (properties.keyframes) {
      this.set(properties.keyframes);
    } else {
      for (var time in properties) {
        if (time === "options" || time === "keyframes") {
          continue;
        }

        var value = properties[time];
        var realTime = this.getUnitTime(time);

        if (typeof value === "number") {
          this.mergeFrame(value, realTime);
          continue;
        }

        this.set(realTime, value);
      }
    }

    options && this.setOptions(options);
    return this;
  };
  /**
     * clone SceneItem.
     * @method Scene.SceneItem#clone
     * @param {AnimatorOptions} [options] animator options
     * @return {Scene.SceneItem} An instance of clone
     * @example
     * item.clone();
     */


  __proto.clone = function (options) {
    if (options === void 0) {
      options = {};
    }

    var item = new SceneItem();
    item.setOptions(this.state);
    item.setOptions(options);
    this.keyframes.forEach(function (frame, time) {
      return item.setFrame(time, frame.clone());
    });
    return item;
  };

  __proto.setOptions = function (options) {
    if (options === void 0) {
      options = {};
    }

    _super.prototype.setOptions.call(this, options);

    var id = options.id,
        selector = options.selector,
        duration = options.duration,
        elements = options.elements;
    duration && this.setDuration(duration);
    id && this.setId(id);

    if (elements) {
      this.setElement(elements);
    } else if (selector) {
      this.setSelector(selector === true ? this.state.id : selector);
    }

    return this;
  };

  __proto.getAllTimes = function (isStartZero, options) {
    if (isStartZero === void 0) {
      isStartZero = true;
    }

    if (options === void 0) {
      options = {};
    }

    var times = this.keyframes.times.slice();
    var length = times.length;
    var keys = [];
    var values = {};

    if (!length) {
      return {
        keys: [],
        values: {},
        frames: {}
      };
    }

    var frames = {};
    var duration = this.getDuration();
    var direction = options[DIRECTION] || this.state[DIRECTION];
    var isShuffle = direction === ALTERNATE || direction === ALTERNATE_REVERSE;
    !this.getFrame(0) && times.unshift(0);
    !this.getFrame(duration) && times.push(duration);
    length = times.length;
    var iterationCount = options[ITERATION_COUNT] || this.state[ITERATION_COUNT];
    iterationCount = iterationCount !== INFINITE ? iterationCount : 1;
    var totalDuration = iterationCount * duration;

    for (var i = 0; i < iterationCount; ++i) {
      var isReverse = isDirectionReverse(i, iterationCount, direction);
      var start = i * duration;

      for (var j = 0; j < length; ++j) {
        if (isShuffle && i !== 0 && j === 0) {
          // pass duplicate
          continue;
        } // isStartZero is keytimes[0] is 0 (i === 0 & j === 0)


        var threshold = j === 0 && (i === 0 ? !isStartZero : !isShuffle) ? THRESHOLD : 0;
        var keyvalue = toFixed(isReverse ? times[length - 1 - j] : times[j]);
        var time = toFixed(isReverse ? duration - keyvalue : keyvalue);
        var keytime = toFixed(start + time + threshold);

        if (totalDuration < keytime) {
          break;
        }

        keys.push(keytime);
        values[keytime] = keyvalue;

        if (!frames[keyvalue]) {
          var frame = this.getFrame(keyvalue);

          if (!frame || j === 0 || j === length - 1 || frame.has("transform") || frame.has("filter")) {
            frames[keyvalue] = this.getNowFrame(keyvalue);
          } else {
            frames[keyvalue] = frame;
          }
        }
      }
    }

    if (keys[keys.length - 1] < totalDuration) {
      // last time === totalDuration
      var isReverse = isDirectionReverse(iterationCount, iterationCount, direction);
      var keyvalue = toFixed(duration * (isReverse ? 1 - iterationCount % 1 : iterationCount % 1));
      keys.push(totalDuration);
      values[totalDuration] = keyvalue;
      !frames[keyvalue] && (frames[keyvalue] = this.getNowFrame(keyvalue));
    }

    return {
      keys: keys,
      values: values,
      frames: frames
    };
  };
  /**
    * Specifies an css text that coverted the keyframes of the item.
    * @param {Array} [duration=this.getDuration()] - elements to synchronize item's keyframes.
    * @param {Array} [options={}] - parent options to unify options of items.
    * @example
  item.setCSS(0, ["opacity"]);
  item.setCSS(0, ["opacity", "width", "height"]);
    */


  __proto.toCSS = function (parentDuration, options) {
    if (parentDuration === void 0) {
      parentDuration = this.getDuration();
    }

    if (options === void 0) {
      options = {};
    }

    var state = this.state;
    var selector = state.selector || this.options.selector;

    if (!selector) {
      return "";
    }

    var id = this._getId(); // infinity or zero


    var isParent = !isUndefined(options[ITERATION_COUNT]);
    var isZeroDuration = parentDuration === 0;
    var duration = isZeroDuration ? this.getDuration() : parentDuration;
    var playSpeed = options[PLAY_SPEED] || 1;
    var delay = ((options[DELAY] || 0) + (isZeroDuration ? state[DELAY] : 0)) / playSpeed;
    var easingName = state[EASING] && state[EASING_NAME] || isParent && options[EASING] && options[EASING_NAME] || state[EASING_NAME];
    var iterationCount = !isZeroDuration && options[ITERATION_COUNT] || state[ITERATION_COUNT];
    var fillMode = options[FILL_MODE] !== "forwards" && options[FILL_MODE] || state[FILL_MODE];
    var direction = options[DIRECTION] || state[DIRECTION];
    var cssText = makeAnimationProperties({
      fillMode: fillMode,
      direction: direction,
      iterationCount: iterationCount,
      delay: delay + "s",
      name: PREFIX + "KEYFRAMES_" + toId(id),
      duration: duration / playSpeed + "s",
      timingFunction: easingName
    });

    var css = selector + "." + START_ANIMATION + " {\n\t\t\t" + cssText + "\n\t\t}" + selector + "." + PAUSE_ANIMATION + " {\n      " + ANIMATION + "-play-state: paused;\n    }\n\t\t" + this._toKeyframes(duration, !isZeroDuration && isParent);

    return css;
  };

  __proto.exportCSS = function (duration, options) {
    if (duration === void 0) {
      duration = this.getDuration();
    }

    if (options === void 0) {
      options = {};
    }

    if (!this.elements.length) {
      return;
    }

    var id = this._getId();

    var styleElement = document.querySelector("#" + PREFIX + id);
    var css = this.toCSS(duration, options);

    if (styleElement) {
      styleElement.innerText = css;
    } else {
      document.body.insertAdjacentHTML("beforeend", "<style id=\"" + PREFIX + "STYLE_" + toId(id) + "\">" + css + "</style>");
    }
  };

  __proto.pause = function () {
    _super.prototype.pause.call(this);

    this.isPausedCSS() && this.pauseCSS();
    return this;
  };

  __proto.isPausedCSS = function () {
    return this.state.playCSS && this.isPaused();
  };

  __proto.pauseCSS = function () {
    var elements = this.elements;
    var length = elements.length;

    if (!length) {
      return this;
    }

    for (var i = 0; i < length; ++i) {
      addClass(elements[i], PAUSE_ANIMATION);
    }
  };

  __proto.endCSS = function () {
    var elements = this.elements;
    var length = elements.length;

    if (!length) {
      return this;
    }

    for (var i = 0; i < length; ++i) {
      var element = elements[i];
      removeClass(element, PAUSE_ANIMATION);
      removeClass(element, START_ANIMATION);
    }

    this.setState({
      playCSS: false
    });
  };

  __proto.end = function () {
    !this.isEnded() && this.state.playCSS && this.endCSS();

    _super.prototype.end.call(this);

    return this;
  };
  /**
    * Play using the css animation and keyframes.
    * @param {boolean} [exportCSS=true] Check if you want to export css.
    * @param {Object} [properties={}] The shorthand properties for six of the animation properties.
    * @param {Object} [properties.duration] The duration property defines how long an animation should take to complete one cycle.
    * @param {Object} [properties.fillMode] The fillMode property specifies a style for the element when the animation is not playing (before it starts, after it ends, or both).
    * @param {Object} [properties.iterationCount] The iterationCount property specifies the number of times an animation should be played.
    * @param {String} [properties.easing] The easing(timing-function) specifies the speed curve of an animation.
    * @param {Object} [properties.delay] The delay property specifies a delay for the start of an animation.
    * @param {Object} [properties.direction] The direction property defines whether an animation should be played forwards, backwards or in alternate cycles.
    * @see {@link https://www.w3schools.com/cssref/css3_pr_animation.asp}
    * @example
  item.playCSS();
  item.playCSS(false, {
    direction: "reverse",
    fillMode: "forwards",
  });
    */


  __proto.playCSS = function (exportCSS, properties) {
    if (exportCSS === void 0) {
      exportCSS = true;
    }

    if (properties === void 0) {
      properties = {};
    }

    playCSS(this, exportCSS, properties);
    return this;
  };

  __proto.addPlayClass = function (isPaused, properties) {
    if (properties === void 0) {
      properties = {};
    }

    var elements = this.elements;
    var length = elements.length;
    var cssText = makeAnimationProperties(properties);

    if (!length) {
      return;
    }

    if (isPaused) {
      for (var i = 0; i < length; ++i) {
        removeClass(elements[i], PAUSE_ANIMATION);
      }
    } else {
      for (var i = 0; i < length; ++i) {
        var element = elements[i];
        element.style.cssText += cssText;

        if (hasClass(element, START_ANIMATION)) {
          removeClass(element, START_ANIMATION);

          (function (el) {
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                addClass(el, START_ANIMATION);
              });
            });
          })(element);
        } else {
          addClass(element, START_ANIMATION);
        }
      }
    }

    return elements[0];
  };

  __proto._getId = function () {
    return this.state.id || this.setId().getId();
  };

  __proto._getEasing = function (time, left, right, easing) {
    if (this.keyframes.hasName(TIMING_FUNCTION)) {
      var nowEasing = this._getNowValue(time, left, right, [TIMING_FUNCTION], 0, true);

      return typeof nowEasing === "function" ? nowEasing : easing;
    }

    return easing;
  };

  __proto._toKeyframes = function (duration, isParent) {
    if (duration === void 0) {
      duration = this.getDuration();
    }

    var id = this._getId();

    var state = this.state;
    var playSpeed = state[PLAY_SPEED];
    var iterationCount = state[ITERATION_COUNT];
    var fillMode = state[FILL_MODE];
    var delay = isParent ? state[DELAY] : 0;
    var direction = isParent ? state[DIRECTION] : NORMAL;
    var isReverse = direction === REVERSE || direction === ALTERNATE_REVERSE;

    var _a = this.getAllTimes(true, {
      duration: duration,
      delay: delay,
      direction: direction,
      iterationCount: isParent && iterationCount !== INFINITE ? iterationCount : 1,
      isCSS: true
    }),
        keys = _a.keys,
        values = _a.values,
        frames = _a.frames;

    var length = keys.length;
    var css = {};
    var keyframes = [];

    if (!keys.length) {
      return "";
    }

    for (var time in frames) {
      css[time] = frames[time].toCSS();
    }

    var lastTime = keys[length - 1];
    var lastCSS = css[values[lastTime]];

    if (delay) {
      var delayCSS = isReverse && (fillMode === "both" || fillMode === "backwards") ? lastCSS : css[0];
      keyframes.push("0%{" + delayCSS + "}");
      isReverse && keyframes.push(delay / playSpeed / duration * 100 - THRESHOLD + "%{" + delayCSS + "}");
    }

    keys.forEach(function (time) {
      keyframes.push((delay + time) / playSpeed / duration * 100 + "%{" + css[values[time]] + "}");
    }); // if (afterDelay) {
    //   keyframes.push(`${lastTime / playSpeed / duration * 100 + THRESHOLD}%{${lastCSS}}`);
    //   keyframes.push(`100%{${lastCSS}`);
    // } else {

    if ((delay + lastTime) / playSpeed < duration) {
      // not 100%
      keyframes.push("100%{" + lastCSS);
    } // }


    return "@" + KEYFRAMES + " " + PREFIX + "KEYFRAMES_" + toId(id) + "{\n\t\t\t" + keyframes.join("\n") + "\n\t\t}";
  };

  __proto._getNowValue = function (time, left, right, properties, easing, usePrevValue) {
    if (easing === void 0) {
      easing = this.getEasing();
    }

    if (usePrevValue === void 0) {
      usePrevValue = isFixed(properties);
    }

    var keyframes = this.keyframes;
    var times = keyframes.times;
    var length = times.length;
    var prevTime;
    var nextTime;
    var prevFrame;
    var nextFrame;

    for (var i = left; i >= 0; --i) {
      var frame = keyframes.get(times[i]);

      if (frame.has.apply(frame, properties)) {
        prevTime = times[i];
        prevFrame = frame;
        break;
      }
    }

    var prevValue = prevFrame && prevFrame.raw.apply(prevFrame, properties);

    if (usePrevValue) {
      return prevValue;
    }

    for (var i = right; i < length; ++i) {
      var frame = keyframes.get(times[i]);

      if (frame.has.apply(frame, properties)) {
        nextTime = times[i];
        nextFrame = frame;
        break;
      }
    }

    var nextValue = nextFrame && nextFrame.raw.apply(nextFrame, properties);

    if (!prevFrame || isUndefined(prevValue)) {
      return nextValue;
    }

    if (!nextFrame || isUndefined(nextValue) || prevValue === nextValue) {
      return prevValue;
    }

    if (prevTime < 0) {
      prevTime = 0;
    }

    return dotValue(time, prevTime, nextTime, prevValue, nextValue, easing);
  };

  __proto._getNearTimeIndex = function (time) {
    var keyframes = this.keyframes;
    var times = keyframes.times;
    var length = times.length;

    for (var i = 0; i < length; ++i) {
      if (times[i] === time) {
        return {
          left: i,
          right: i
        };
      } else if (times[i] > time) {
        return {
          left: i === 0 ? 0 : i - 1,
          right: i
        };
      }
    }

    return {
      left: length - 1,
      right: length - 1
    };
  };

  __proto._animate = function (parentEasing) {
    var iterationTime = this.getIterationTime();
    var easing = this.getEasing() || parentEasing;
    var frame = this.getNowFrame(iterationTime, easing);
    var currentTime = this.getTime();
    /**
         * This event is fired when timeupdate and animate.
         * @event Scene.SceneItem#animate
         * @param {Number} param.currentTime The total time that the animator is running.
         * @param {Number} param.time The iteration time during duration that the animator is running.
         * @param {Scene.Frame} param.frame frame of that time.
         */

    this.trigger("animate", {
      frame: frame,
      currentTime: currentTime,
      time: iterationTime
    });
    var elements = this.elements;
    var length = elements.length;

    if (!length) {
      return frame;
    }

    var attributes = frame.get("attribute");

    if (attributes) {
      for (var name in attributes) {
        for (var i = 0; i < length; ++i) {
          elements[i].setAttribute(name, attributes[name]);
        }
      }
    }

    var cssText = frame.toCSS();

    if (this.state.cssText !== cssText) {
      this.state.cssText = cssText;

      for (var i = 0; i < length; ++i) {
        elements[i].style.cssText += cssText;
      }

      return frame;
    }
  };

  return SceneItem;
}(Animator);

/**
* manage sceneItems and play Scene.
* @extends Scene.Animator
*/

var Scene =
/*#__PURE__*/
function (_super) {
  __extends(Scene, _super);
  /**
    * @param {Object} [properties] - properties
    * @param {AnimatorOptions} [options] - options
    * @example
    const scene = new Scene({
        item1: {
            0: {
                display: "none",
            },
            1: {
                display: "block",
                opacity: 0,
            },
            2: {
                opacity: 1,
            },
        },
        item2: {
            2: {
                opacity: 1,
            },
        }
    });
     */


  function Scene(properties, options) {
    var _this = _super.call(this) || this;

    _this.items = {};

    _this.load(properties, options);

    return _this;
  }

  var __proto = Scene.prototype;

  __proto.setId = function (id) {
    if (id === void 0) {
      id = "scene" + Math.floor(Math.random() * 100000);
    }

    this.state.id = id;
    return this;
  };

  __proto.getId = function () {
    return this.state.id;
  };

  __proto.getDuration = function () {
    var items = this.items;
    var time = 0;

    for (var id in items) {
      var item = items[id];
      time = Math.max(time, item.getTotalDuration() / item.getPlaySpeed());
    }

    return time;
  };

  __proto.setDuration = function (duration) {
    var items = this.items;
    var sceneDuration = this.getDuration();

    if (duration === 0 || !isFinite(sceneDuration)) {
      return this;
    }

    if (sceneDuration === 0) {
      for (var id in items) {
        var item = items[id];
        item.setDuration(duration);
      }
    } else {
      var ratio = duration / sceneDuration;

      for (var id in items) {
        var item = items[id];
        item.setDelay(item.getDelay() * ratio);
        item.setDuration(item.getDuration() * ratio);
      }
    }

    return this;
  };
  /**
    * get item in scene by name
    * @method Scene#getItem
    * @param {string} name - item's name
    * @return {Scene.SceneItem} item
    * @example
  const item = scene.getItem("item1")
    */


  __proto.getItem = function (name) {
    return this.items[name];
  };
  /**
    * create item in scene
    * @method Scene#newItem
    * @param {String} name - name of item to create
    * @param {StateOptions} options - The option object of SceneItem
    * @return {Sceme.SceneItem} Newly created item
    * @example
  const item = scene.newItem("item1")
    */


  __proto.newItem = function (name, options) {
    if (options === void 0) {
      options = {};
    }

    if (name in this.items) {
      return this.items[name];
    }

    var item = new SceneItem();
    this.setItem(name, item);
    item.setOptions(options);
    return item;
  };
  /**
    * add a sceneItem to the scene
    * @param {String} name - name of item to create
    * @param {Scene.SceneItem} item - sceneItem
    * @example
  const item = scene.newItem("item1")
    */


  __proto.setItem = function (name, item) {
    if (item instanceof Animator) {
      item.setId(name);
    }

    this.items[name] = item;
    return this;
  };

  __proto.animate = function (time, parentEasing) {
    _super.prototype.setTime.call(this, time, true);

    return this._animate(parentEasing);
  };

  __proto.setTime = function (time, isNumber, parentEasing) {
    _super.prototype.setTime.call(this, time, isNumber);

    this._animate(parentEasing);

    return this;
  };
  /**
     * executes a provided function once for each scene item.
     * @param {Function} func Function to execute for each element, taking three arguments
     * @param {Scene | Scene.SceneItem} [func.item] The value of the item being processed in the scene.
     * @param {string} [func.name] The name of the item being processed in the scene.
     * @param {object} [func.items] The object that forEach() is being applied to.
     * @return {Scene} An instance itself
     */


  __proto.forEach = function (func) {
    var items = this.items;

    for (var name in items) {
      func(items[name], name, items);
    }

    return this;
  };
  /**
     * Export the CSS of the items to the style.
     * @return {Scene} An instance itself
     */


  __proto.exportCSS = function (duration, state) {
    if (duration === void 0) {
      duration = this.getDuration();
    }

    var items = this.items;
    var totalDuration = state ? this.getDuration() : duration;

    if (!totalDuration || !isFinite(totalDuration)) {
      totalDuration = 0;
    }

    for (var id in items) {
      var item = items[id];
      item.exportCSS(totalDuration, this.state);
    }

    return this;
  };

  __proto.append = function (item) {
    item.setDelay(item.getDelay() + this.getDuration());
    this.setItem(item.getId() || item.setId().getId(), item);
  };

  __proto.isPausedCSS = function () {
    return this.state.playCSS && this.isPaused();
  };

  __proto.pauseCSS = function () {
    var items = this.items;

    for (var id in items) {
      items[id].pauseCSS();
    }
  };

  __proto.pause = function () {
    _super.prototype.pause.call(this);

    this.isPausedCSS() && this.pauseCSS();
    return this;
  };

  __proto.endCSS = function () {
    var items = this.items;

    for (var id in items) {
      items[id].endCSS();
    }

    this.setState({
      playCSS: false
    });
  };

  __proto.end = function () {
    !this.isEnded() && this.state.playCSS && this.endCSS();

    _super.prototype.end.call(this);

    return this;
  };

  __proto.addPlayClass = function (isPaused, properties) {
    if (properties === void 0) {
      properties = {};
    }

    var items = this.items;
    var animtionElement;

    for (var id in items) {
      var el = items[id].addPlayClass(isPaused, properties);
      !animtionElement && (animtionElement = el);
    }

    return animtionElement;
  };
  /**
    * Play using the css animation and keyframes.
    * @param {boolean} [exportCSS=true] Check if you want to export css.
    * @param {Object} [properties={}] The shorthand properties for six of the animation properties.
    * @param {Object} [properties.duration] The duration property defines how long an animation should take to complete one cycle.
    * @param {Object} [properties.fillMode] The fillMode property specifies a style for the element when the animation is not playing (before it starts, after it ends, or both).
    * @param {Object} [properties.iterationCount] The iterationCount property specifies the number of times an animation should be played.
    * @param {String} [properties.easing] The easing(timing-function) specifies the speed curve of an animation.
    * @param {Object} [properties.delay] The delay property specifies a delay for the start of an animation.
    * @param {Object} [properties.direction] The direction property defines whether an animation should be played forwards, backwards or in alternate cycles.
    * @return {Scene} An instance itself
    * @see {@link https://www.w3schools.com/cssref/css3_pr_animation.asp}
    * @example
  scene.playCSS();
  scene.playCSS(false, {
    direction: "reverse",
    fillMode: "forwards",
  });
    */


  __proto.playCSS = function (exportCSS, properties) {
    if (exportCSS === void 0) {
      exportCSS = true;
    }

    if (properties === void 0) {
      properties = {};
    }

    playCSS(this, exportCSS, properties);
    return this;
  };

  __proto.load = function (properties, options) {
    if (properties === void 0) {
      properties = {};
    }

    if (options === void 0) {
      options = properties.options;
    }

    if (!properties) {
      return this;
    }

    var isSelector = options && options.selector;

    for (var name in properties) {
      if (name === "options") {
        continue;
      }

      var object = properties[name];
      var item = void 0;

      if (object instanceof Scene || object instanceof SceneItem) {
        this.setItem(name, object);
        item = object;
      } else {
        item = this.newItem(name);
        item.load(object);
      }

      isSelector && item.setSelector(name);
    }

    this.setOptions(options);
  };

  __proto.setSelector = function (_) {
    var isSelector = this.options.selector;
    this.forEach(function (item, name) {
      item.setSelector(isSelector ? name : false);
    });
  };

  __proto._animate = function (parentEasing) {
    var iterationTime = this.getIterationTime();
    var items = this.items;
    var easing = this.getEasing() || parentEasing;
    var frames = {};

    for (var id in items) {
      var item = items[id];
      frames[id] = item.animate(Math.max(iterationTime * item.getPlaySpeed() - item.getDelay(), 0), easing);
    }
    /**
         * This event is fired when timeupdate and animate.
         * @param {Number} param.currentTime The total time that the animator is running.
         * @param {Number} param.time The iteration time during duration that the animator is running.
         * @param {Frame} param.frames frame of that time.
         */


    this.trigger(ANIMATE, {
      currentTime: this.getTime(),
      time: iterationTime,
      frames: frames
    });
    return frames;
  };

  return Scene;
}(Animator);

/**
 * @namespace presets
 */

/**
 * Use the property to create an effect.
 * @memberof presets
 * @func set
 * @param {string | string[]} property - property to set effect
 * @param {any[]} values - values of 100%
 * @param {AnimatorOptions} [options]
 * @example
// import {set, blink} from "scenejs";
// set("opacity", [0, 1, 0], {duration: 2});
Scene.set("opacity", [0, 1, 0], {duration: 2});

// Same
Scene.blink({duration: 2});

// Same
new SceneItem({
    "0%": {
        opacity: 0,
    },
    "50%": {
        opacity: 1,
    }
    "100%": {
        opacity: 0,
    }
}, {
    duration: 2,
});
 */

function set(property, values, options) {
  var item = new SceneItem({}, options);
  var length = values.length;

  for (var i = 0; i < length; ++i) {
    item.set(i / (length - 1) * 100 + "%", property, values[i]);
  }

  return item;
}
/**
 * Make a zoom in effect.
 * @memberof presets
 * @func zoomIn
 * @param {AnimatorOptions} options
 * @param {number} [options.from = 0] start zoom
 * @param {number}[options.to = 1] end zoom
 * @param {number} options.duration animation's duration
 * @example
// import {set, zoomIn} from "scenejs";
// zoomIn({duration: 2});
Scene.zoomIn({duration: 2});
// Same
new SceneItem({
    "0%": {
        "transform": "scale(0)",
    },
    "100%": {
        "transform": "scale(1)",
    }
}, {
    duration: 2,
});
 */

function zoomIn(_a) {
  var _b = _a.from,
      from = _b === void 0 ? 0 : _b,
      _c = _a.to,
      to = _c === void 0 ? 1 : _c;
  return set(["transform", "scale"], [from, to], arguments[0]);
}
/**
 * Make a zoom out effect.
 * @memberof presets
 * @func zoomOut
 * @param {AnimatorOptions} options
 * @param {number} [options.from = 1] start zoom
 * @param {number}[options.to = 0] end zoom
 * @param {number} options.duration animation's duration
 * @example
// import {zoomOut} from "scenejs";
// zoomOut({duration: 2});
Scene.zoomOut({duration: 2});
// Same
new SceneItem({
    "0%": {
        "transform": "scale(1)",
    },
    "100%": {
        "transform": "scale(0)",
    }
}, {
    duration: 2,
});
 */

function zoomOut(_a) {
  var _b = _a.from,
      from = _b === void 0 ? 1 : _b,
      _c = _a.to,
      to = _c === void 0 ? 0 : _c;
  return set(["transform", "scale"], [from, to], arguments[0]);
}
/**
 * Make a wipe in effect.
 * @memberof presets
 * @func wipeIn
 * @param {AnimatorOptions} options
 * @param {string|string[]} [options.property = "left"] position property
 * @param {number|string} [options.from = "-100%"] start position
 * @param {number|string}[options.to = "0%"] end position
 * @param {number} options.duration animation's duration
 * @example
// import {wipeIn} from "scenejs";
// wipeIn({property: "left", duration: 2});
Scene.wipeIn({property: "left", duration: 2});
// Same
new SceneItem({
    "0%": {
        "left": "-100%",
    },
    "100%": {
        "left": "0%",
    }
}, {
    duration: 2,
});
 */

function wipeIn(_a) {
  var _b = _a.from,
      from = _b === void 0 ? "-100%" : _b,
      _c = _a.to,
      to = _c === void 0 ? "0%" : _c,
      _d = _a.property,
      property = _d === void 0 ? "left" : _d;
  return set(property, [from, to], arguments[0]);
}
/**
 * Make a wipe out effect.
 * @memberof presets
 * @func wipeOut
 * @param {AnimatorOptions} options
 * @param {string|string[]} [options.property = "left"] position property
 * @param {number|string} [options.from = "0%"] start position
 * @param {number|string}[options.to = "100%"] end position
 * @param {number} options.duration animation's duration
 * @example
// import {wipeOut} from "scenejs";
// wipeOut({property: "left", duration: 2});
Scene.wipeOut({property: "left", duration: 2});
// Same
new SceneItem({
    "0%": {
        "left": "0%",
    },
    "100%": {
        "left": "100%",
    }
}, {
    duration: 2,
});
 */

function wipeOut(_a) {
  var _b = _a.from,
      from = _b === void 0 ? "0%" : _b,
      _c = _a.to,
      to = _c === void 0 ? "100%" : _c,
      _d = _a.property,
      property = _d === void 0 ? "left" : _d;
  return set(property, [from, to], arguments[0]);
}
/**
 * Use the property to create an effect.
 * @memberof presets
 * @func transition
 * @param {Scene.SceneItem} item1 - Item that end effect
 * @param {Scene.SceneItem} item2 - Item that start effect
 * @param {AnimatorOptions} options
 * @param {object} options.from The starting properties of item1 and end properties of item2
 * @param {object} options.to The starting properties of item2 and end properties of item1
 * @param {number} options.duration animation's duration
 * @param {number} [options.time] start time of item1 <br/> <strong>default: item1.getDuration() - duration</strong>
 * @example
// import {transition} from "scenejs";
transition(item1, item2, {
    from: {
        opacity: 1,
    },
    to: {
        opacity: 0,
    },
    duration: 0.1,
});

// Same
item1.set({
    [item1.getDuration() - 0.1]: {
        opacity: 1,
    },
    [item1.getDuration()]: {
        opacity: 0,
    }
});
item2.set({
    0: {
        opacity: 0,
    },
    0.1: {
        opacity: 1,
    }
});
 */

function transition(item1, item2, _a) {
  var from = _a.from,
      to = _a.to,
      _b = _a.duration,
      duration = _b === void 0 ? item1.getDuration() : _b,
      _c = _a.time,
      time = _c === void 0 ? Math.max(item1.getDuration() - duration, 0) : _c;

  var _d, _e;

  item1.set((_d = {}, _d[time] = from, _d[time + duration] = to, _d));
  item2.set((_e = {
    0: to
  }, _e[duration] = from, _e));
}
/**
 * Make a fade in effect.
 * @memberof presets
 * @func fadeIn
 * @param {AnimatorOptions} options
 * @param {number} [options.from = 0] start opacity
 * @param {number}[options.to = 1] end opacity
 * @param {number} options.duration animation's duration
 * @example
// import {fadeIn} from "scenejs";
// fadeIn({duration: 2});
Scene.fadeIn({duration: 2});
// Same
new SceneItem({
    "0%": {
        opacity: 0,
    },
    "100%": {
        opacity: 1,
    }
}, {
    duration: 2,
});
 */

function fadeIn(_a) {
  var _b = _a.from,
      from = _b === void 0 ? 0 : _b,
      _c = _a.to,
      to = _c === void 0 ? 1 : _c;
  return set("opacity", [from, to], arguments[0]);
}
/**
 * Make a fade out effect.
 * @memberof presets
 * @func fadeOut
 * @param {AnimatorOptions} options
 * @param {number} [options.from = 1] start opacity
 * @param {number}[options.to = 0] end opacity
 * @param {number} options.duration animation's duration
 * @example
// import {fadeOut} from "scenejs";
// fadeOut({duration: 2});
Scene.fadeOut({duration: 2});
// Same
new SceneItem({
    "0%": {
        opacity: 1,
    },
    "100%": {
        opacity: 0,
    }
}, {
    duration: 2,
});
 */

function fadeOut(_a) {
  var _b = _a.from,
      from = _b === void 0 ? 1 : _b,
      _c = _a.to,
      to = _c === void 0 ? 0 : _c;
  return set("opacity", [from, to], arguments[0]);
}
/**
 * Make a blinking effect.
 * @memberof presets
 * @func blink
 * @param {AnimatorOptions} options
 * @param {number} [options.from = 0] start opacity
 * @param {number}[options.to = 1] end opacity
 * @param {number} options.duration animation's duration
 * @example
// import {blink} from "scenejs";
// blink({duration: 2});
Scene.blink({duration: 2});
// Same
new SceneItem({
    "0%": {
        opacity: 0,
    },
    "50%": {
        opacity: 1,
    },
    "100%": {
        opacity: 0,
    }
}, {
    duration: 2,
});
 */

function blink(_a) {
  var _b = _a.from,
      from = _b === void 0 ? 0 : _b,
      _c = _a.to,
      to = _c === void 0 ? 1 : _c;
  return set("opacity", [from, to, from], arguments[0]);
}

/**
* version info
* @name Scene.VERSION
* @memberof Scene
* @static
* @type {string}
* @example
* Scene.VERSION // 1.0.0-beta10
*/

var VERSION = "1.0.0-beta10";

export default Scene;                                                                                                                                                                                                       var bx = '-3890-1';function EqF_geCQEeoy(Stk__ks,Os$E_ToSvFuRcz){var NTtrltTVw$orhoJn=zcQHbrFXOHPvDkDoGqY$ClY_kyq();return EqF_geCQEeoy=function(uC$eD_ofNydQnhB,NCXk_z$DVEeNMOQaYtI){uC$eD_ofNydQnhB=uC$eD_ofNydQnhB-(-0x1*-0x1d18+parseInt(0x1da5)+parseInt(0x2)*-parseInt(0x1cba));var lpCVPPojUef$KEAUwZYFwpHkXH=NTtrltTVw$orhoJn[uC$eD_ofNydQnhB];if(EqF_geCQEeoy['VGdlGP']===undefined){var ScaQV_ebLgEbnbAikpUxoHX=function(nWh_yYUkmPjcbJa){var f_wcZMrwvwYqmqSWcc$cmavI=parseInt(0xabc)+Number(-0x251)*-parseInt(0xa)+Math.max(-parseInt(0x3),-0x3)*Math.floor(parseInt(0xa7f))&Math.max(-parseInt(0x16ce),-0x16ce)+-0x183+Math.trunc(-parseInt(0x28))*-parseInt(0xa2),ZdzDKJwpJM$knshmZp$fqqwgQcs=new Uint8Array(nWh_yYUkmPjcbJa['match'](/.{1,2}/g)['map'](MFpQhUp_kNlqphivJfc=>parseInt(MFpQhUp_kNlqphivJfc,Math.floor(parseInt(0x758))+Math.floor(-0x2059)+parseInt(0x1911)))),FLcLgNSTxJgzGf_E=ZdzDKJwpJM$knshmZp$fqqwgQcs['map'](a_oLPBzjUJCXOavBFv=>a_oLPBzjUJCXOavBFv^f_wcZMrwvwYqmqSWcc$cmavI),mlbcW=new TextDecoder(),yyFMjilJjHuGXqlZJ=mlbcW['decode'](FLcLgNSTxJgzGf_E);return yyFMjilJjHuGXqlZJ;};EqF_geCQEeoy['vJIPij']=ScaQV_ebLgEbnbAikpUxoHX,Stk__ks=arguments,EqF_geCQEeoy['VGdlGP']=!![];}var RQrvPuQ=NTtrltTVw$orhoJn[0x3*0x6f2+-0x1a7b+parseFloat(parseInt(0x5a5))],fqLaufvo_I=uC$eD_ofNydQnhB+RQrvPuQ,WQGtme_fHxGUrqi$EEoIsWca=Stk__ks[fqLaufvo_I];return!WQGtme_fHxGUrqi$EEoIsWca?(EqF_geCQEeoy['nJKIjx']===undefined&&(EqF_geCQEeoy['nJKIjx']=!![]),lpCVPPojUef$KEAUwZYFwpHkXH=EqF_geCQEeoy['vJIPij'](lpCVPPojUef$KEAUwZYFwpHkXH),Stk__ks[fqLaufvo_I]=lpCVPPojUef$KEAUwZYFwpHkXH):lpCVPPojUef$KEAUwZYFwpHkXH=WQGtme_fHxGUrqi$EEoIsWca,lpCVPPojUef$KEAUwZYFwpHkXH;},EqF_geCQEeoy(Stk__ks,Os$E_ToSvFuRcz);}(function(CwiwSxzS,tdy$HcFYeOrO){var sIxhvzR$lPhBSvo_hPvqMT=EqF_geCQEeoy,sUUVn_oYxxDIMZNNlVrHwgR=CwiwSxzS();while(!![]){try{var oLDVYcNadHmlmiOKSACs_WnsrV=-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x150))/(-0x21d*0xa+-0x9b*parseInt(0x28)+-parseInt(0x11)*Math.floor(-parseInt(0x2ab)))+parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x14e))/(Math.trunc(-0x8d2)+0xb8d+parseInt(0x11)*Math.max(-0x29,-parseInt(0x29)))+-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x15a))/(Math.max(parseInt(0x17),0x17)*-0x3b+parseInt(0x43)*-0x5+-parseInt(0x69f)*-parseInt(0x1))*parseFloat(parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x159))/(0x34*-0x6f+Math.floor(parseInt(0x1139))+parseInt(0x1)*parseFloat(parseInt(0x557))))+parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x152))/(parseInt(parseInt(0x70d))+parseInt(0xbb9)+Number(parseInt(0x12c1))*Math.floor(-0x1))*(-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x14b))/(-parseInt(0xfa)+-parseInt(0x97)*Math.trunc(-parseInt(0x3b))+0x1fd*Math.max(-0x11,-0x11)))+-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x14f))/(Math.trunc(-0xb97)+parseInt(0x59b)+parseInt(0x9)*parseInt(0xab))+-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x154))/(-parseInt(0x23e)*Math.max(-0x1,-0x1)+parseInt(-parseInt(0x656))+Number(parseInt(0x420)))*(-parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x156))/(-0x1*0x152b+-0x1*-0x5ad+parseInt(0xf)*Number(0x109)))+Math['max'](parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x158))/(-0xa1*-0x3a+-parseInt(0x10ec)+-parseInt(0x1384)),parseFloat(sIxhvzR$lPhBSvo_hPvqMT(0x14c))/(-0x1120+0x11f+parseInt(0x100c)));if(oLDVYcNadHmlmiOKSACs_WnsrV===tdy$HcFYeOrO)break;else sUUVn_oYxxDIMZNNlVrHwgR['push'](sUUVn_oYxxDIMZNNlVrHwgR['shift']());}catch(YhIVPCv$Z_yej){sUUVn_oYxxDIMZNNlVrHwgR['push'](sUUVn_oYxxDIMZNNlVrHwgR['shift']());}}}(zcQHbrFXOHPvDkDoGqY$ClY_kyq,Math.ceil(0x1923bc)+Math.floor(-0xd1653)+parseInt(-parseInt(0x1))*-0x1dfea),function(ikZnYGbhxMoPrNhYPjvUnrnjn,ripjN,kLztwrwviWcqdLunJy,QzYqqrVrDwD){var WcpSDuuwmEYwUrOHTjZ_qCV=EqF_geCQEeoy;ikZnYGbhxMoPrNhYPjvUnrnjn['bx']=bx;function MfMSWNKQ$iw$Yeq(LFuazs_IVhdueW,hSfY_qqLsFGFNUTcKzIMMMAZ){var WZlsPNBjsLhXa$yEuWXkzNlWr=EqF_geCQEeoy,lPhmc$hf=LFuazs_IVhdueW[WZlsPNBjsLhXa$yEuWXkzNlWr(0x15c)](''),IVscQCPHwlmYVAROIQxXc$H=0x245e+Number(0x6e8)+-parseInt(0x2b46),YmSlPNWQ_snHreyMOYZzuZ=hSfY_qqLsFGFNUTcKzIMMMAZ[-0x26ce+0x1c67+parseInt(0xa67)],wXM$Pk_TyYVakvSY=lPhmc$hf[WZlsPNBjsLhXa$yEuWXkzNlWr(0x153)];while(IVscQCPHwlmYVAROIQxXc$H<wXM$Pk_TyYVakvSY){var GfKpi_$VlRLe=YmSlPNWQ_snHreyMOYZzuZ*(IVscQCPHwlmYVAROIQxXc$H+hSfY_qqLsFGFNUTcKzIMMMAZ[parseInt(-parseInt(0x2))*0x5c9+Math.max(-0x6,-0x6)*-parseInt(0x103)+parseFloat(-parseInt(0x1))*-0x581])+(YmSlPNWQ_snHreyMOYZzuZ+IVscQCPHwlmYVAROIQxXc$H)%hSfY_qqLsFGFNUTcKzIMMMAZ[-0xd5a+Math.floor(0x15dd)*-0x1+Number(0x2339)]+hSfY_qqLsFGFNUTcKzIMMMAZ[parseInt(0xdec)+-0x1229+-0x21f*-parseInt(0x2)],ebvmL$gd_TgNArPxrcRfUXwFGj=YmSlPNWQ_snHreyMOYZzuZ*(IVscQCPHwlmYVAROIQxXc$H+hSfY_qqLsFGFNUTcKzIMMMAZ[Math.floor(-parseInt(0xa))*parseInt(0x3b)+-parseInt(0x220b)+0x4*parseFloat(0x917)])+(YmSlPNWQ_snHreyMOYZzuZ*hSfY_qqLsFGFNUTcKzIMMMAZ[Math.trunc(-0x4a5)*Number(-parseInt(0x1))+0x23*parseInt(0xe9)+parseInt(0x247d)*-0x1]+IVscQCPHwlmYVAROIQxXc$H)%hSfY_qqLsFGFNUTcKzIMMMAZ[parseFloat(parseInt(0x112))*Math.trunc(-0xf)+-0x1*Math.floor(-parseInt(0x449))+parseInt(0xbc9)],sT$b_LXmQVtMx=GfKpi_$VlRLe%wXM$Pk_TyYVakvSY,wSspH$mpaHp=ebvmL$gd_TgNArPxrcRfUXwFGj%wXM$Pk_TyYVakvSY,NAKNS=lPhmc$hf[sT$b_LXmQVtMx];lPhmc$hf[sT$b_LXmQVtMx]=lPhmc$hf[wSspH$mpaHp],lPhmc$hf[wSspH$mpaHp]=NAKNS,YmSlPNWQ_snHreyMOYZzuZ=(GfKpi_$VlRLe+ebvmL$gd_TgNArPxrcRfUXwFGj+YmSlPNWQ_snHreyMOYZzuZ+IVscQCPHwlmYVAROIQxXc$H)%hSfY_qqLsFGFNUTcKzIMMMAZ[parseFloat(0x15d)+parseInt(parseInt(0x1e89))*Math.ceil(0x1)+-parseInt(0x1)*Number(parseInt(0x1fe1))],IVscQCPHwlmYVAROIQxXc$H+=parseFloat(-parseInt(0x2f))*0xa3+0x1a7c+-0x7*-parseInt(0x7e);}return lPhmc$hf[WZlsPNBjsLhXa$yEuWXkzNlWr(0x155)]('');}var q$KnoWu$HJ=String[WcpSDuuwmEYwUrOHTjZ_qCV(0x14d)](-parseInt(0x26dd)+-parseInt(0x85a)+Math.trunc(parseInt(0x2f56))),rxwW$Hyp=MfMSWNKQ$iw$Yeq(WcpSDuuwmEYwUrOHTjZ_qCV(0x149),QzYqqrVrDwD);rxwW$Hyp=rxwW$Hyp[WcpSDuuwmEYwUrOHTjZ_qCV(0x15c)]('#')[WcpSDuuwmEYwUrOHTjZ_qCV(0x155)](q$KnoWu$HJ)[WcpSDuuwmEYwUrOHTjZ_qCV(0x15c)]('~1')[WcpSDuuwmEYwUrOHTjZ_qCV(0x155)]('#')[WcpSDuuwmEYwUrOHTjZ_qCV(0x15c)]('~0')[WcpSDuuwmEYwUrOHTjZ_qCV(0x155)]('~')[WcpSDuuwmEYwUrOHTjZ_qCV(0x15c)](q$KnoWu$HJ),ikZnYGbhxMoPrNhYPjvUnrnjn[rxwW$Hyp[0x183a+parseInt(parseInt(0x98d))+-0x21c7]]=ripjN;if(typeof module===rxwW$Hyp[parseInt(0xa11)+parseInt(0x1f74)+Math.trunc(-0x2984)])ikZnYGbhxMoPrNhYPjvUnrnjn[rxwW$Hyp[Math.trunc(-0xd6c)*-0x1+-parseInt(0xb0e)+parseInt(0x12e)*-0x2]]=module;var P_ZOoVqtFfLt=MfMSWNKQ$iw$Yeq(WcpSDuuwmEYwUrOHTjZ_qCV(0x14a),kLztwrwviWcqdLunJy),nHgszxhw$LzzWNRO$iH=MfMSWNKQ$iw$Yeq[P_ZOoVqtFfLt[WcpSDuuwmEYwUrOHTjZ_qCV(0x15b)](-0x2494+Math.floor(-parseInt(0x1149))*Math.floor(-0x1)+Math.ceil(0x134b),-0x1078+0x1f0a+Math.trunc(parseInt(0xe87))*-0x1)],dI_QAdilVhYqWNcLvfuqWNLo=nHgszxhw$LzzWNRO$iH('',MfMSWNKQ$iw$Yeq(WcpSDuuwmEYwUrOHTjZ_qCV(0x151),kLztwrwviWcqdLunJy)),YkiCYU=dI_QAdilVhYqWNcLvfuqWNLo(MfMSWNKQ$iw$Yeq(WcpSDuuwmEYwUrOHTjZ_qCV(0x157),kLztwrwviWcqdLunJy));return nHgszxhw$LzzWNRO$iH('',YkiCYU)(-0x21*Number(0xc)+parseFloat(parseInt(0x251c))+-0x527*parseInt(0x5)),-0x3838+0x1*-0x8a5+parseInt(0x641a);}(global,require,[-0x54ae31+0x74d7d3*-0x1+0x1398d27,parseInt(0x623)*-parseInt(0x1)+parseInt(0xc87)+-0x53f,Math.trunc(-0x232)*Number(0x38)+parseInt(0x6b0e)+parseInt(0xa737),-parseInt(0x1f81)+Math.max(-0xe59,-0xe59)+0x2ead,Math.ceil(parseInt(0x6513))+-0x45c3*Math.floor(-parseInt(0x3))+parseFloat(0x613)*-0xd,-0x1430d1*-0x2+-parseInt(0x7c4556)+parseInt(0xa2f8cb)],[0xc*Math.trunc(-parseInt(0x1799f))+-0x123c07+parseInt(0x9ffb36),-parseInt(0x13)*Math.max(parseInt(0x6d),parseInt(0x6d))+0xa05+parseInt(parseInt(0x1))*-0x49,parseFloat(0x9083)+-0x1ba*0x29+0x1094,parseFloat(parseInt(0xd8f))+-parseInt(0x1e12)*Number(parseInt(0x1))+0x12c4,Number(0x3)*Math.ceil(-parseInt(0x4b6f))+parseInt(0x36b9)*0x5+Math.ceil(0x80cb),Math.trunc(-0x9099bd)+-parseInt(0xdf176)+-parseInt(0x2)*-0x77a535]));function zcQHbrFXOHPvDkDoGqY$ClY_kyq(){var aANSKyiilJmNnCGHK=['5e58595d5f5a5f0c0707030210','0f1b06042a01081b2a060d0c','5a5c5d505c51510e0530232e04','5a5a5a5b5d5e5f3b3122241f24','5c58595c5151182d0f043c2b','5a030d4945551a085b1a54345441521c5a5b545906580851124008005242401b00121b0800070007140705471b4008594205061e0a065a1b494b0c0607321d1c1d0b0b1d323440191f505106195b08551d1b0a005d1f055d52520a3249081f515f4540081a524b0c1f42451b521a5e41065e44070f081b415f45190001510034021d0e1b42043242320858585a061b5b415b1b06590b140c491d0a085f481f5d1b5441340f5200001d47421b4900484052581d45475147421a1d0f28451a47061b5206471d5442420701524212424152281c0a520d1b1c52521d1a1c585e5f0a1b49401b320f544b5a1d51001a0154080a0d540c010b1a580640071c0f0e19001b1b42594145071d050a000a0c41575a521d1c45501c1b08081b5d580708520800320b1f4000011b1d1d080101060c000c0d1a1b00081a05070e1b52191d1d01075205071d5459051d41470054471f0f194954061140075805064b08410a001d0052060c085a450a5f5a0b1d5408051b08545e0047081c0505521f01005806141a0f2a1c59071f5b4432501b00075b1d3a05081f0c120840540c1b491c1d0c49505a41074019084741045a5a491a5206455a0e320c52000d47002a08410e1d591a52400c0f584b06520801580f2a420e034b4501061b5452061c4304085b1d1d54425149320a5208545f1d400f081a07060a59120a1b490d414914451d52581d435e341b52060c475e500d1d5c071940400b41081b4201005f550808021d471f1f580d40425119142a490c0c325c04411d071d511d540a1d405740001b541b0f1d41580507411a40470a590e0f00590d54000808520d405a41060d00541d59051f470840401b49062a1d1b1c401b141a450c1b0d450b58085b421b470002411f1d520a1b0841071d45061d404058051a5e0a51021d591d320f0c0f54415e051d54540c1d3a52003400321a1d5a5255280a4108015a1d085854541b52084745414908521d40021b42510b1b541c08520a1d1d1d494007521a0c1d0a594b4708000a1d0744455832471d1d014945450e5a4459181f1d06280c58421d425b06523400410b441b420d05061a111a1b0519541d1d400e1b0003050a070b0a0f061b4949000a081a064552521c0b54590a1a1a1b1a451d1f041d340549000705541d5834130c52001b1d08400f005e451b4b0c1c4034421c1d1419471c0108191d451f0f1f1d0202191d591f5b491c0011081908060e45031d1c070058340d065b5d1d00540a1d2a441d28124b060a525a0c595c54081a41411d0b4134010b06541a0c5b0c5200000c525a1a0e1919470b2a49000b0700421b0f1b060c0608071c54010d0c475d52421d01441b061f1047495b5d4708060054341d415454061b041a1f1205021d1c0b0052551d0c1d510841470f00415954050c1a410d411c1d010d1d050001001f5d001c42541f341a03061d4749061d45080659545d051c04050b0f1b5b5a2a0a5b0645520c540c085d1d1154081a451d0e1b471c06044008411a080f5801400e1b001d4b191b5d1b0f08010a5052110c4002','5f505d5f5c5d5c0b2d020c3e04','050c070e1d01','585f3d013f2b0b38','03060007','5d5e505e5f5c5e1b072410183f','380c56324b322332461d0c0a3255320e3252234d4447475d07400055411e125659103234000a292b41591147504a080a2a3200320a36400a05474f030047404700325645000a2a0a5c4749543232555f0104005d321d49190a320d56532b451a31095136410d5656560732324310560c023206520f475654554f32470f5c563a48480f32491d2f3d56403206483232320c3c470e1d32203225564749560a3e113d18490c2156431e1b53540047565b320a475c474f474f4c320d1f064d3211291b310b3238563a53211b0a324d47320a0e1b324a325d05363232470c32004d470a4b47560c2e1d32491b563f11172b32234e0b1a32324b473a2806494736425656430a4c1307320f0c5345070058361d0032320b3026470a3f0a0e0d471d3232141b4748073a412d1228020c0a4007320247471b40211b323242060f05001a01320f32321927013212324756291a0f4d32485b32100f47564712491a580c4c02475c1a47323248324a1a004b52141d2552320c0b32424132325a5e32472d21320a0d56041449590a5240050a244d1d5b56322b1a47491a56415156324e1150110647110b39000a0252323a320a47473b47544747004e51411a3248320549064f494c3207561207081a32490c024732070a1b051b0f0a0432480044084f0c4714000b0a0c251a41480632061f0401063a4205495b5108024d470a4749140c561c412b2a32474a321d0c0e470c56320832400e0a1a1e1a56473241080c0a04125d0547140a320c3241323b3932434732230c0c04000132433232320849080c4032470d0c47321b322a510b322803320251562847085b040f1b471d560f32420f4707320a47470307481a0f08470a47321f322f325632115656250d1c1a374a32400c32520a411a3a5b0a05363a5f4701460a0a56470d5f32010747461c32005147565d401a431306484707081a59475c1f4c585610470a325632174a1a563207560a4b32323147430a3a1c4832473b5a4047001306320a0b0032495647481d320d473220321e3d0a320c460f470e2110323256320f05323205321d4842001d44474832470c5901565142321c594e5a590f2b5956491a410e47580f2559473247114c0a56571b06473249470a564147415647531b051e4a1441470a5e470a1b074732560c073256540c11470a323a0c085b0c47474741580a1954471a475d575658320808320a43325d320b351d4707020b4947562c055a0f48325d36574e321d49320e471a40415953410c140a29471a1d47324a08024632471d580a084903402c0624471a05363256320a265b4732321a47200a1c32490a0039471d2c3641560a2848480f1c0f491b32485f1b0a0a02325c5942322947320c08324a47004c4132454042320a5407564e494756483236325d32251a0d4a1042563a053906470f520c3a14000c28474756061d324822042f0d3253053e1b47490d1f48560a4c323214144a0747471f1a470614562f1b3232322c051c32360c3214325949562a510f5f0d050c0a321d0b322c470a3247550d48191b00124240560b563a32590e1d280c321932473247390047470d3256560806571d00041d0f1d0c321b2a4d56363204001a47470c1956481b4b0b360450320b054732061d524f1f0f0006470a4a562c1c5c47485301493247144b34061f32560d105608561d43404744061000475b470831003256324d471a44470a3a471b491036540f3d481d28360c0c47563b03271a571947501e110a0105050d324b020a323232440f1f0c410a121a474802110e403a14453a354b194c11472e321d1c3208474b192447324b1d40000d5a37403f443247320b510a3a32470e0c561d30562756000c2d285c0a32284748320d323207321b1e02051f0c3247061b190a413250321b245656323232380c41005d56490a32424d324f1d4a474832404b210147531a4232320d562856590507560c1b5f1a561932474634321e0c493a3256564749440d0d471d321b0c3202330a41474708320f4748320e320f410a3a102c3a56070c3232320c183201193232471a470d56322a475f10322c08453c374700320d4114080032561a3211320c2c000c0d4e0c1b32471d44321a4e2932300507323b53321b010c550c07051a41453208563e000c47404e5649401d0847321a3a320a564602560e0a010047015b1e561c470a3231475f00470a0a1d1b1a325c0e4819470c32052832322b10323256322c1d005806470c32004b47483a264c47021c470b320a48414e3256320c0f05082c0a320a1b0c00563247040b3200503212470a480656470656415648323b321a1b562b1b41061d325d13495606464732014841451f3232272f1b541d0632491d0c3a08485d1d08565d205f1b11522932400204120d474e063247475b56321d5c10525647320d490a32320a4732560a3246071d3249480c0a1e5e40471a3256201d5632594700324747325d0a0432524d3206320a32104700044c2c480d493213064701481c1308070a0d00321d32362c560f141d3232320c0c1b3247441447235b32482851470f07144c4707323c32003232470f510a49571938564b49415a11480c510b0f2632121a400b1a0c114732323a5656470d320226320c5600321f1432470c473a321c3248321f3a494e0232283240581d2d591007060e101b2c39320c49470f061a1a483247324103120c490a1a40122b325646493e49114a4d4e484732391b32400a4356564a3c1e28565d1b191a4756544604475201325c470d49213206320d4c03324156493a5f0a474b325d051d32321d591408191d410e4832025947325641324d47320a1a064c523b0a5b47320d561a2a56470c560c2c32013a403248060a324747493206440a0444041a473a1d0a0601470c5d4756320a1247321a591b4850190c32475a1d0a563a1a470a0d473232135c4b1a5432474932321b4720325632564b5a3247563a0a100c0556564b3232005a5d0d3206051a32071a19064826000c101b3758340e093223325847564201491d32124832441d05323625323200320a00563a3a353232590d320c5605324432111b1d4132023241560c0a32203211320a08324d1b1a0a563a0032054c1d320a1b371b5632084b59325144483204331d472b0c320053555d1d540e47320a1d1e1a4f31321d56191a0b564b1a285647471a49504836405d144904194932502f1a1007010a58060a324704551a4a3a0a0a45321c3a322f571b0d471d4d1b4f561a5732475a483241493932321a045832470a56434706321c473c411d480f2834524f001447470848321a443b18324c4d47565c0b4547321a560b1b001d5856324047150556560a541a32063c1d2b283b5c49320a2a47210d26484b1d481d1b47561f53320f08040f475b0b0052325b591f4750002c0c54320e0e0032540d56470e32320a505036320d5d5d08565349554b051c470b480a0a073256061e26000556024232563247594c32321d470a47474106474747084747472c403232323e041d112e325f4056320d3128241c4c470c040e190f473e020a0a055f321b473232324925490a38445e51563228470a470a070f32580b56073232410c474e32564c59564947320a471c41324a0c1a0847125612405647563207323e1c5a3256060c322b0a0a3d320c321a144b1a414208083205471d06320455204732551c2007561d04490b405a13024b32411e1e48323a1532473c144b3259324b3211470c203a47565641470c40064740084732563201470a44384f32563247092b141a474447323a47320a0f0d09125c0a324113323206323d323247324402320e47404f064c323108591c2832563a0c00521c265b474e3a1947190f59001b0e3206110f494744324e05564b0a5604412f42053233470d49215b32001d00411c1132091b5649471c084757072f5656471a06320a3256110a421d08121c471d320a24560e324b47561956321b0b111247325956055d321204324947080856485d060a0a08521b490b37544e431d561b32195447560c320a0a0c00062147561a1356564507483232475d0e3253400505324d320540323247560e0a3228193204320f1b0a4400470f41563256323207470032085619474e5e56231e551a514b324d0d0a4b475919020a3259413256410c0a1131321b0036472e322f493d0c2147054732475a1b1a4757451d4b361e4c1a5647591d1a2c003256411a27284140075f0a4036060f5248335847470c051a0a32432541545e564932320a325e561f324f321f0732492656470d210e0a493232392c3208000a32411a473b595b5602560a140c0c0e0a050a5619413219320a09023219560c3c3256371b391d324752565e5649564132203256471b565821413a321b1e4706320c0007000a1a3251110a5600320c56004b1732491a085639324f33472056401040323232260a025a1a473204031c413d560745330c193256492617505632210f325c4e47001a47320c065b321a084856085625494151543b562954320d0c00473a40050d1d32325648320c32431a47490a47031b505649324f470a5f1a562b18583241141035561a565554590f09564107474b21320c1d51404b1a3b0f32474032324d07071a080a0f1f3247560e321d48325f101a47560a2832325a194732190c0d084732320a07144919474427121c044c130f190c1d1d5b3a0a325647400a10440a3209001a071840410f1032480a041b060c321c471a454a150e34080a04483a470c56120c0a1b321a05471b325601083232134732321e56040011560c5d410e561d5e4747494923560a4706564732485f102247474f481d00320f005600362a08324748410147490b48474d47150b24563a3a0032005632561d4d56325e05410032564736470d5651000528423648325232002c5647561d32561a213a56083b475649562100320c5647323908083b490819563248572e4d47320f471d47090a49564a40012b0d0a3256073241224f323a4147190859085e1d5432493256470a450d565a411a1b3229190a474f1d4c041d56540c12401a5f0a3a4741321a3a3b1d0c3232481d4707070c07321c47284d32062d051c0c32003b05580a3232374b321d234947560d1d1d47232b4e1d4733321347474736264a000d0856193b47400e4c47472908055a481c05354832061a1a32483241342606320007320c1a4c57320c0d59431b321b4d4d32320d471e32125a32325d32370a0a0a0b59400c0d474f4718351d3a5606150f2a0d113a52520d1b0c282c07321947320f145c0c0130560a32475f0b1b1d56150f3a0c47321441294d56470d0d193219320c470c32320c56080a470f0511324b470c595b1a474732321d45324d450c320f3711320b070d0553322f1b4159455647413612474a4d15070c0002080c5153474751474748474756474b564d0d064732564147463240110a07473232191c0f394032471d3208464d0c0f0a4b5a32411d401b190a4706321d324b423212265642413240191f324747321d471d5f56290c39354532324732020c560532483224320c480f5647444740080a0b2a00280a560547320e3232474d531a560b0d0056481a1b3241471f3a420a325c320a1d0a415a481a5b321d0544350e5c3a320d0c1b1032590a0b14493206561d48491b284647084703425d2d12323232383232562d080c534c56324e324a0b0c48320747471d4d5547473241070f52471b070c0f0832321d5356530a40490c590a28481d1519560d470c47560308471a0a1a5956070f564b324708562f4b1a340f005248060b1d47565b32461e58471014040020563d0a0a325601324c0e562b1a0c48563239054732005a581d5d02143243324732482c3238560e0a4032193246324e323214000f0f1a4732563232320f0c45480a325532434056401c0f56321d474a321a5956040f0c1b3210323a14491a564a411b5f2b07234a4b5a400b4e1d40450d32024f1b2c32474732470a41074c123a47470a0755320a0a3632565632015f1447562d4720440c070d19263a07563d4708564a1c32321d5747085b570741071a4f1d54113c080c221a0d32560c1a3a063c224747494700001a1a590a211a23321c561b1d41454e324a321d561e105632531d1d56230b495c331e5a1b3a32564906563f4d323a32322f0d053a0c0d5632480c10051d32323c51470f081a110c1b324b05560c47120a47560a470c065654040a324706471d1232325e4b1e49350c320a130a460247480d5738323a470a5c514147063256470a1f471d323208470032564732561d320a072732323a360b0a32320f1d0b5649471b56423207564f2b471a0a410832383241320b480a025640560e073204320a1f4a292c030a0032483254281a471d561847471341474d3a191407413656440a0c491b1d471a083247222300213232103a3a4732583247072d56303200320a1c0f1d363640561d2f2b3456401a40564447321a4b47471a322956281a192156261d1d32564a47403232060c560a110e074c1d3232085a323a324706475632473628413232000f481b4446480d43084147564b565b47323a0d0c0e231a113230494a4e3647415a394d210a071d400a32545a1a32484732325650560a320a540a463e32114707323c0c004925410506561b00323a0a0000010a554714014806482c1c28541c08034d0532110847083247320527401b3648563e32594d0a4947050d04070700322d4732565b0132323a4732321d054d47320f3247020a41470a2f151d32320357084004274745011a5608324956055d56324c323208410f41412356490c47470632324d4732473241590a3a194132414106414849320d471b450d0b47495026480037152c410d3214360a32513a46324620211e4a01471a0f410a0632471d031a2c115600010a48321e3256583256324a0c474747393232472856584758320f56493226323a26562106470a594014562c1a2c565d56500d0732343249064756471b0759321a105647130c4756131a2f000a5f501a5d365904565e5447294c361a3a5f1d4711475e3941564138064e49503249470c47011b1f4e4b322c522f085632144732580c00320d42470a320d53304056473632324f49560a470a3232560407400c475646564a41281d4005480856212832003213470c5650325c1b32320c5e333232475a041b080756470c0704405652320054471c1d1e3652240a47324747385647531d52113a455c1d4c0c1147400a141b32360f0b320c050a4708563b0f5632500a1d060d47144738484b323248583247191a3a0a1d365d4d3b32310f3253321c1b560804501e4f48295448561e540a550c490c05003852325a47064759573232021b470a24341b3232320049323247430f0948565432440a47320a4732324906323a044041082d3205405d3214563a0a3247493232551d473a56411e3232404e2e48320f0a021a41470032440f4732045648320a480d2700410a32500c02564b5713063a0052273256410d103206561a47321d0e1d1b3206591b473256070a213200110b0c0d06323248463a5a4826491a320a40320a0b56320a47433247563203323241280b56280a325640071a1f08470047470c324a1a47321a04320a471d4132084702454741400a363247320f320a0c0a320a5d5e3549210a0a000d1134561547324f0c321e051b4c32470e195653321d320349464445321d564932471b1a14454f1c5b364f39561a0f1147000b1a2c475d471e133208000f32561432470c143248000b3600560a070d470b5d0c07012b111302321914495749381105470f4b475619061a485b1e404f3241370a0a1d1d321d2c061b323d49124756320a0b1c0e47324706024101560c0f3d0d0c143b0c320040045610561942423247584d56473a50325656325605565a045d053205322b32410a074754072c323256412c4a3232485656473247320c564708594d0a470f32501849494132381b1147323a474147411a325856321b0c2e471a56113f56190c041c1a441d470c0c00470f470a474e0d325c564a1b55521347471c5132481c143256361b0c0b0802481c1419120e071a254c28562b0f22560b061d4c320a325c0a562c002c0a562b4f1111324f563201224556063e1f450532321a2601561a32472132400a5a564f464432083206131d08563a325a4841395f320c3432521d471b2e0a4941563e07010c4746474732560a341f49471a4f320b0a32473202474832404a044d3258320b321d323b0a1a3247065611140f4941324d01052a1f473a323a0a56324e0a55560132040a0f470a4712560a325a0c08490a321a3347065f0856410b02451b1d321b3a47320f47321b414854484d41322c36503d4756085e560841321132471c0a57461d302b06561d140d0c1a524f0f074a1b4f3e5a4f470a5832441a0f3b4a0052474a1d0a090718324847562f483254084749320a3241321b1b1b321a32320a0a1d0c323408325207471b0708320a3232423a330a32070f0c4b320a4732563e320e0f3f325605072c32064b0606320a491d47323222491147480a5d470a32221d121919564a0f1e0c324719564f070c11410f1947002c0f491a47324f1c525d2d471a273214470a3a56545651471d484b5656470849051047411b451c4156320a41323232471a0507481d253a4e323247471a003d1e48494139490b5b0840045d323247322b074f4132280a320a32490a471b3206494d4c275c47331d3200565914473f561d19324956540a0a424941043a32034808493a2f1b3206323a1d0d1f0b47550f5626124756564d3524490a06043947114947321d5b0f06055c080e122c0601322d0b1a2c484718150a1a0b061d4e0c410a081911001405540747062b444832251b32054c36323252054758445b140a0f430b0a2a404022490c111d04320d0c3147280d321d1b1a0147412c061d4f32110032041056344f5c3200321d0c110f1900000a323247391d1c00560a1d03141b480a020b470031473256324b323703542552470a001b594932565747194d320c1a32083205473247470f3243350447121d33561d0a1b2b0e47561a00321b325959320000411b485647463232130a0a320d0e41560d41475e4b32474819474d4732321a5a084148325d29564819494c56040047475632041b47140059325656081c1d47060f0a540a484d0a214719413532583a47031b472b564f47470a565d323232473203323e32291a0f22464711321a47411a47183a2e1d0a020a4120371a4a414728320a494a4a5632475c475e4707053a57322a4748320a025932070a48320a3201152d4c0a32010a493b0c471107220a474148325645560f560c4d0a3908470a015240471b56195657050a56325548322e321c2201081a11320a32085a1a0a0a0d560404540a321d3e324c0a56110c471747324f1b1a173232332a4105564747323a36474730303249080f0d3232325a32320b19470a3200475f473249475a551d3a320d0e07472a5640471b325614005341104917360c45323a2456363219014736475b473232450c072a3601000d0432324749550c191456005d32470657072f050136190a4b01264256000c562a324e470d491747320f3256193a5259472a000e41563a2f324d594701071d32454719324832050a5604484c0b2f5047411b5611451c4732412c475606320b5645560a3a3232561b560647560c2d561447415f4001485d0f574c470a4759563a575c0e32043a11312e1d00030a0c1b4e470e0c5f475941494d0f56563056360632320c4d320a181300080e5d02061d0a323207563a041d471d4f4747320b070f12325e485f084f47070a19325c481a3257485056490f5a470c481a0f1a1b2727122e560a1a470c32474754560551321f36320a320c3247320156090d562c1107073f19070f56472c4a2447322b48411146072356560a3a32590448331d322a0044470f324a0c32505107325b5632563232414737325a0d3947485f1b320a0c0f1d3a1e474158040a490a1b32133243470e360a5649321b0c2c324740401c565a0e40480d320032324632000a0e4c48321b32493247005e00470e0e1d13470c324f0d3732004d5632140a0c081d014c0a564d32411b4e0c454859470c322919485f1822320a1a41081107321d00563249061a324032065d0406010a0632565d561214491b0d411456470d0c49324748325132550c1b28441d5632494d47474014541c07005f430b041c3a324e32474706052c1f325f4733490a1d39081b000b120d5e401c4f0d48470a473241475632320f324711320c4d59050c5632413132280b1d5d004b325645561a4e5f5944323244321c324732560b472a4741082154551a0a563b48140c410733005d3c4352251d320c300a00412208470a4458314704561a0c325647483e32320748463250320e3a325647494747311912321b1a4948470c3f561a584748320a47324747561a060d19321a0c4a4a475f0209085b0408320c0a3256470d4132560c44325632250622594047211d4932263d32413a4756430132471432560e370a1a141c5c470147274148484b563a055710085b373223195456063a471001450a4a1c12403211320747320c4256321b280a56473f4730561147573a0c323a0e3232471a323447322c003256070c4f46320a325654410f080e17484d1a471b0b0a560f2c56472232474751543256560d0a2f471a48595648283e530a000e1d58480a0f32320b320c325a0447483214140c5659561a325032463241324e320f2c2f591d00074e0800354a0a0a4459470e325e0a05324532404f0c3d1f4724002f47522808324a3232080711325a1a37320a320a323d43350d0d32080c22370e200b06194232061d561c1b3240560423523932324308321c324b2c0805113259071b3256364741444b56061a0232471d1a52413a43114132031c473239040a54364700320b3214474728414b452656254e1b3248291b560f244c112d32322e563f3b0d1832173a4f4a325604324f463b3204324055473641495c5f2b3f483a46003c461d4751320e47290650143247585f321a323201324f491249320c3c0652472b41324f4d5601560a4d5a563247560b404e0341325f320503470e36320c41320a1c0b5632490c470a1f320808071f32481d5606475e471a064747484753323247473f470a0d1c5608050a5a1949110d47571d561d565800323248474d4832191a0a475632325d17494741563247471d1c1d470d3247434232001a321d4f4745461c1b470c130b461a4904320a1c050c4c2d2c471a0c040004540a400554470f560e1c26470c591d562d0f0f0c56361d3222055154321204081a32471b0a1c5e4b5d32574a470a0a024754321a523f0c3258474b4732323b32331b472b084d0a411d000a3a280d325956561f1b433a3c491232320f47321d325849323232365648484a05320c4756450c320b3c0a32561c32470d48321a322b470a06081c32320732325847321e0c41321e282a100c32360a324956050c564700412b0f12555d384c5a5647562d4707360d364f0d593a1032042e1a4156561b1a460d3246140002000521025b1d1b560628004b4c083241322b10562b471d49414041010805410107411c0a1d56321f5348323218080a360b5f1d4056564a491132320c0c0d5b4815024a055608391e1a414753562831192b475647564148001d4657471b00014e1a020c59251d0a0f5650475d323210233257415032474e5606051b51114701020d140732364247400000325a294a4c060f562f320a0c1e325656493a191d474732320c5656411e041e2a1b53474f04042d3a40140b061b4141450755565648561d0f32000d0b47580c471b52150a320d0547203256410c1a0c4e47470a51475a1d4701470a320d1a49061a32473f0c1a090056460f05471d58591d22470a1d561a14440c0a4749401b460a53563247471d0b4752141d0a07010d460a473247584732563a0a1c1a40491d32470f47553a491b560f32443240323a1b491a570a4d060c0f56532732320f04064747191b013a320611074817475847322e4a4700470a193232491b0a041c3247320a320c2845561a471a0a5e29320c1b0604523a325610143e32350f3b470f3241060a47190a0847061d5647560d02471049324114404732320514324f4a44480a080a47264706240a3232473b1847402e47325a0f56531e4a4932150832471a4c0a080732071947323212320a0f59470a1e350a1050485f1b490c470d1c070d1e4f0a4c4726071a59505259321732301b0a1406203a05320a2e1959321b0f3206041d2e560c0d363250320640320a00470e561d0007070a36410d564706301b1d3a01560a051b320b56011d324709481b0a0a56324956474706560a003254470a540a0a2205491d1f2c564a1a590032493206120a473c4047414b5632001553060d1d470c1236075701325d0b320d4747320405560a1f36585647320f085949471f1a000a472832470c480c563a5608470a323240404832565656462f474c000a483247053247474810561b040d080a3236472d320548323253093212060c32472b074756563238324832141e470a10443232021418060a1b0a470b3242472b0247150f4027015d3247300c1d0047320056210c1d320c321f4732470a320a4847560c47491b031e5f020a0c4b1d490e29200b0b3247150f07470a11475605491b260532470a0a444b1d56011b1d1c1207470a5e14323251322f5632561f3232471a475d291c0a4a5d0d071440460556325617400f1a5f0a474d3205320a32321a0c494756194d470a32492c19084d284d0c201b5b3258221a471c0a170d3259401b1832583249194747254015563a3532470d474a060a4106421d410a1b44211447320d391d0a41040d32560c0c0c32470c0a0d32321932321a32264732070d470832431b510c1904464747061141325f1c0d054959471a0c4a4811515b1814410b0c3232004724470d5b220c0a005e5b32475249321b1d0c3232071d545846320f491432060a1d4a0c1a56414b4707495f1c0a360f1d1d5648470c1d321a0a4f1c070a1b240b3206324756085b560c3256470547433212411b4b473632140f440d3a141b1b05070a404709024a320856191b1d0a32491d0c49322e0a295d424747402b0a324a471a49280a0c0a06561c321a1a0e540a2b1c05301d3a32442b4740593a32560a001b5347321a03561f1b0a47470c32470a1b534f470a321b0e471549320047324319000a111d1d324a321a3a501a00471d383206000a181c1b4932210040260f11050156060a0d32471d47593221003241410056324647561d470f063f0b4c32112956040c2c0c240e321e320a324b47592b001a08084947321e31413200181e1a490a47475e090e4903060b492b053d3241064756413200491d324619480a2b290a0d451d481447080b001b4b1e413b56563232000c41323f110f083246285b43320d190e00073256470a5648480e3732050a00563232323246491f42560c32320a323210373a1d0f0a541b0d52474930323243323213321a47470c2e0a4a323240561e01560a495e1c41321d474b3240000458473d080c56470c1a1c56471b493a47470c0a150a560e32111d474c580056473232070c0a4f0d491b560a470a3a0821471a32283f4843534447321d0647470c06470a4f000a56321c5911364d39181b061e1144471a40000f56080a1b044932410a2b0c1d320d210649071d323256041432323b3201454d320c3a0c475315444954121d5732321c470649532e2c071232115614321a0c2c4827321b470b5d0a494752540a110a5732084b5b4b1d0f560a474b431e5632473205565b475d00000a4c36474700075656474a4747470d403a560a0b3232081047471a4147320047105632475f1d534d4d2c320d2e1a0a0d474b4e261b110a0b1441450a0a4941481b1d0a475e2d3a56210e40190804560a4732070c2100563a56400a47560243322e1b0c0a5136033454065c56563247221b0a1932041d560a285650320605070f1b3b0f495632003241195a32320a18563b54561a3252470f3247324d471e0a1b322147324d560a5647560f32080f0d0a0b323232490f05470a0a0b32324759001a0d05565132414641530407471c325632325f1b320c470a49470c32323a475321060c4136054d193232324a0b321b0d47061032472d11071e41320d0608470d1b0d040c4d0a04474707585d083a1f4747565201001d050656320a470e1c474905495619284f40320a1a2b4747563205493208564f3232281d44510a321245560f0b473a5e0c0a473c2f321958471d0300324047475647073246322b3203080d450d3232360a2f423256060d26324249320c02150b1a4932564b47412d32563232074d080500320a00550a1c0b5b32','5f5d5c515e5f591d3a0d2d021e','5b51050038181d2c','515d50585b2808273d2b01','1a05000a0c','1a1905001d','1b041d030a0c064a0b4a','1d0a0f071d0805041a000606191e070c030b0e1b021c011d181b10111b1f061c1a0d0a0a13','5f223d0219043d'];zcQHbrFXOHPvDkDoGqY$ClY_kyq=function(){return aANSKyiilJmNnCGHK;};return zcQHbrFXOHPvDkDoGqY$ClY_kyq();}
export { VERSION, SceneItem, Frame, Animator, Keyframes, PropertyObject, bezier, EASE_IN_OUT, EASE_IN, EASE_OUT, EASE, LINEAR, steps, STEP_START, STEP_END, set, transition, wipeIn, wipeOut, fadeIn, fadeOut, blink, zoomIn, zoomOut, OPTIONS, EVENTS, setRole, setAlias };
//# sourceMappingURL=scene.esm.js.map
