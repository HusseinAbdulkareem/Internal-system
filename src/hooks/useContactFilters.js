import { useState, useMemo } from "react";

export function useContactFilters(contacts, entities) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMinistry, setSelectedMinistry] = useState("all");
  const [selectedEntity, setSelectedEntity] = useState("all");

  // Filter entities based on selected ministry
  const filteredEntitiesByMinistry = useMemo(() => {
    if (!entities || selectedMinistry === "all") return entities;
    return entities.filter(
      (entity) => entity.ministry?._id === selectedMinistry
    );
  }, [entities, selectedMinistry]);

  // Filter contacts based on search and filters
  const filteredContacts = useMemo(() => {
    if (!contacts) return [];

    return contacts.filter((contact) => {
      // Search filter (name or phone)
      const matchesSearch =
        searchTerm === "" ||
        contact.personName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.phone?.includes(searchTerm);

      // Ministry filter
      const matchesMinistry =
        selectedMinistry === "all" ||
        contact.entity?.ministry?._id === selectedMinistry;

      // Entity filter
      const matchesEntity =
        selectedEntity === "all" || contact.entity?._id === selectedEntity;

      return matchesSearch && matchesMinistry && matchesEntity;
    });
  }, [contacts, searchTerm, selectedMinistry, selectedEntity]);

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setSelectedMinistry("all");
    setSelectedEntity("all");
  };

  const hasActiveFilters =
    searchTerm !== "" || selectedMinistry !== "all" || selectedEntity !== "all";

  return {
    searchTerm,
    setSearchTerm,
    selectedMinistry,
    setSelectedMinistry,
    selectedEntity,
    setSelectedEntity,
    filteredEntitiesByMinistry,
    filteredContacts,
    clearFilters,
    hasActiveFilters,
  };
}
