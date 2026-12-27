import baseProperties from '../data/properties';
import { readHostPropertiesRaw, normalizeHostProperty } from '../services/propertyCatalog';

export function getAllProperties() {
  const host = readHostPropertiesRaw().map((r) => normalizeHostProperty(r));
  return [...baseProperties, ...host];
}