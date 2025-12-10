import { useState, useEffect, useMemo } from "react";

export function useDashboardFilters(allContacts = [], limit = 10) {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [ministryId, setMinistryId] = useState("all");
  const [entityId, setEntityId] = useState("all");

  const filteredContacts = useMemo(() => {
    return allContacts.filter((contact) => {
      const searchMatch =
        search === "" ||
        contact.responsiblePerson
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        contact.phone1?.includes(search) ||
        contact.phone2?.includes(search);

      const ministryMatch =
        ministryId === "all" ||
        contact.ministry?._id === ministryId ||
        contact.ministry?.id === ministryId;
      const entityMatch =
        entityId === "all" ||
        contact.entity?._id === entityId ||
        contact.entity?.id === entityId;

      return searchMatch && ministryMatch && entityMatch;
    });
  }, [allContacts, search, ministryId, entityId]);

  const totalPages = Math.ceil(filteredContacts.length / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const currentContacts = filteredContacts.slice(startIndex, endIndex);

  const pagination = {
    page: page,
    totalPages: totalPages,
    total: filteredContacts.length,
  };

  const handleClearFilters = () => {
    setSearch("");
    setMinistryId("all");
    setEntityId("all");
  };

  const hasActiveFilters =
    search !== "" || ministryId !== "all" || entityId !== "all";

  useEffect(() => {
    setPage(1);
  }, [search, ministryId, entityId]);

  return {
    // State
    page,
    setPage,
    search,
    setSearch,
    ministryId,
    setMinistryId,
    entityId,
    setEntityId,

    filteredContacts,
    currentContacts,
    pagination,
    hasActiveFilters,

    handleClearFilters,
  };
}
