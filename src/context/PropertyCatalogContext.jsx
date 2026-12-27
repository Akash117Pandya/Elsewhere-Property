import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';
import {
  createHostProperty,
  deleteHostProperty,
  getHostProperties,
  normalizeHostProperty,
  setHostPropertyStatus,
  updateHostProperty,
} from '../services/propertyCatalog';
import baseProperties from '../data/properties';

const HOST_PROPERTIES_KEY = 'stayscape:host-properties';

const PropertyCatalogContext = createContext(null);

export function PropertyCatalogProvider({ children }) {
  const [rawHostProperties, setRawHostProperties] = useLocalStorage(
    HOST_PROPERTIES_KEY,
    []
  );
  const [version, setVersion] = useState(0);

  const hostProperties = useMemo(
    () => rawHostProperties.map((record) => normalizeHostProperty(record)),
    [rawHostProperties]
  );

  const properties = useMemo(() => {
    const published = hostProperties.filter((property) => property.status === 'Published');
    return [...baseProperties, ...published];
  }, [hostProperties]);

  const getPropertyById = useCallback(
    (id) => properties.find((property) => property.id === id) || null,
    [properties]
  );

  const getPropertyBySlug = useCallback(
    (slug) => properties.find((property) => property.slug === slug) || null,
    [properties]
  );

  const getPropertiesForOwner = useCallback(
    (ownerId) => getHostProperties(ownerId),
    [rawHostProperties, version]
  );

  const addProperty = useCallback(
    (owner, input) => {
      const record = createHostProperty(owner, input);
      setRawHostProperties((prev) => [record, ...prev]);
      return record;
    },
    [setRawHostProperties]
  );

  const updateProperty = useCallback(
    (id, ownerId, updates) => {
      const updated = updateHostProperty(id, ownerId, updates);
      if (updated) setRawHostProperties(readRawSafe());
      return updated;
    },
    [setRawHostProperties]
  );

  const deleteProperty = useCallback(
    (id, ownerId) => {
      const changed = deleteHostProperty(id, ownerId);
      if (changed) setRawHostProperties(readRawSafe());
      return changed;
    },
    [setRawHostProperties]
  );

  const setStatus = useCallback(
    (id, ownerId, status) => {
      const updated = setHostPropertyStatus(id, ownerId, status);
      if (updated) setRawHostProperties(readRawSafe());
      return updated;
    },
    [setRawHostProperties]
  );

  const refresh = useCallback(() => {
    setRawHostProperties(readRawSafe());
    setVersion((value) => value + 1);
  }, [setRawHostProperties]);

  const value = useMemo(
    () => ({
      properties,
      hostProperties,
      getPropertyById,
      getPropertyBySlug,
      getPropertiesForOwner,
      addProperty,
      updateProperty,
      deleteProperty,
      setStatus,
      refresh,
    }),
    [
      properties,
      hostProperties,
      getPropertyById,
      getPropertyBySlug,
      getPropertiesForOwner,
      addProperty,
      updateProperty,
      deleteProperty,
      setStatus,
      refresh,
    ]
  );

  return (
    <PropertyCatalogContext.Provider value={value}>
      {children}
    </PropertyCatalogContext.Provider>
  );
}

function readRawSafe() {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(HOST_PROPERTIES_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function usePropertyCatalog() {
  const context = useContext(PropertyCatalogContext);
  if (!context) throw new Error('usePropertyCatalog must be used inside PropertyCatalogProvider');
  return context;
}