import { CityImprovementMaintenanceGold, Gold } from '../../Yields';
import {
  CityRegistry,
  instance as cityRegistryInstance,
} from '@civ-clone/core-city/CityRegistry';
import Effect from '@civ-clone/core-rule/Effect';
import Income from '@civ-clone/core-treasury/Rules/Income';
import cityIncome from '@civ-clone/base-treasury/lib/income';

// What the cities bring in and pay out each turn, as `city/process-yield/gold` collects it: all of it, Anarchy or not,
//  with the upkeep civ2-city-improvement's `Cost` rule charges.
export const getRules = (
  cityRegistry: CityRegistry = cityRegistryInstance
): Income[] => [
  new Income(
    'civ2-treasury:treasury/income/cities',
    new Effect(cityIncome(Gold, CityImprovementMaintenanceGold, cityRegistry))
  ),
];

export default getRules;
