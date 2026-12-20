"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRules = void 0;
const Yields_1 = require("../../Yields");
const CityRegistry_1 = require("@civ-clone/core-city/CityRegistry");
const Effect_1 = require("@civ-clone/core-rule/Effect");
const Income_1 = require("@civ-clone/core-treasury/Rules/Income");
const income_1 = require("@civ-clone/base-treasury/lib/income");
// What the cities bring in and pay out each turn, as `city/process-yield/gold` collects it: all of it, Anarchy or not,
//  with the upkeep civ2-city-improvement's `Cost` rule charges.
const getRules = (cityRegistry = CityRegistry_1.instance) => [
    new Income_1.default('civ2-treasury:treasury/income/cities', new Effect_1.default((0, income_1.default)(Yields_1.Gold, Yields_1.CityImprovementMaintenanceGold, cityRegistry))),
];
exports.getRules = getRules;
exports.default = exports.getRules;
//# sourceMappingURL=income.js.map