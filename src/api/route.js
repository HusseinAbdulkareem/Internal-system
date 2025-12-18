import { useAxios } from "@/hooks/useAxios";

//Beneficiary System API Routes
// Fetch all users with pagination
export function GetAllUsers(page = 1, limit = 10, search = "") {
  const axios = useAxios();
  return {
    queryKey: ["users", page, limit, search],
    queryFn: async () => {
      try {
        const response = await axios.get("users", {
          params: {
            page,
            limit,
            search,
          },
        });

        return response.data;
      } catch (error) {
        console.error("Error fetching users:", error);
        return { data: [], pagination: null };
      }
    },
    keepPreviousData: true,
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch single user by id
export function GetUserById(id) {
  const axios = useAxios();
  return {
    queryKey: ["user", id],
    queryFn: async () => {
      try {
        const response = await axios.get(`users/${id}`);
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching user by id:", error);
        return null;
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all roles
export function GetAllRoles() {
  const axios = useAxios();
  return {
    queryKey: ["roles"],
    queryFn: async () => {
      try {
        const response = await axios.get("roles");

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all ministries with pagination
export function Min(page = 1, limit = 10, search = "") {
  const axios = useAxios();
  return {
    queryKey: ["Ministry", page, limit, search],
    queryFn: async () => {
      try {
        const response = await axios.get("contacts/ministries", {
          params: {
            page,
            limit,
            search,
          },
        });

        return response.data;
      } catch (error) {
        console.error("Error fetching ministries:", error);
        return { data: [], pagination: null };
      }
    },
    keepPreviousData: true,
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all entities with pagination
export function Entitie(page = 1, limit = 10, search = "") {
  const axios = useAxios();
  return {
    queryKey: ["Entitie", page, limit, search],
    queryFn: async () => {
      try {
        const response = await axios.get("contacts/entities", {
          params: {
            page,
            limit,
            search,
          },
        });

        return response.data;
      } catch (error) {
        console.error("Error fetching entities:", error);
        return { data: [], pagination: null };
      }
    },
    keepPreviousData: true,
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all contacts with pagination
export function Contacts(
  page = 1,
  limit = 10,
  entityId = "",
  ministryId = "",
  search = ""
) {
  const axios = useAxios();
  return {
    queryKey: ["Contacts", page, limit, entityId, ministryId, search],
    queryFn: async () => {
      const response = await axios.get("contacts/beneficiary-contacts", {
        params: {
          page,
          limit,
          entityId,
          ministryId,
          search,
        },
      });
      return response.data;
    },
    keepPreviousData: true,
  };
}

// Fetch all reports sections
// Fetch all statistics
export function GetAllStatistic() {
  const axios = useAxios();
  return {
    queryKey: ["statistic"],
    queryFn: async () => {
      try {
        const response = await axios.get("dashboard");

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    // staleTime: 10 * 60 * 1000,
    // cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all daily-reports
export function GetAllDailyReports({ page = 1, limit = 10 } = {}) {
  const axios = useAxios();
  return {
    queryKey: ["daily-reports", page, limit],
    queryFn: async () => {
      try {
        const response = await axios.get("daily-reports", {
          params: {
            page,
            limit,
          },
        });

        return response.data?.data;
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    // staleTime: 10 * 60 * 1000,
    // cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch single daily report by id
export function GetDailyReportById(id) {
  const axios = useAxios();
  return {
    queryKey: ["daily-report", id],
    queryFn: async () => {
      try {
        const response = await axios.get(`daily-reports/${id}`);
        return response.data?.data;
      } catch (error) {
        console.error("Error fetching daily report by id:", error);
        return null;
      }
    },
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all departments with pagination
export function Departments(page = 1, limit = 10, search = "") {
  const axios = useAxios();
  return {
    queryKey: ["departments", page, limit, search],
    queryFn: async () => {
      try {
        const response = await axios.get("departments", {
          params: {
            page,
            limit,
            search,
          },
        });

        return response.data;
      } catch (error) {
        console.error("Error fetching departments:", error);
        return { data: [], pagination: null };
      }
    },
    keepPreviousData: true,
    staleTime: 10 * 60 * 1000,
    cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}

// Fetch all Notifications
export function Notification() {
  const axios = useAxios();
  return {
    queryKey: ["departments"],
    queryFn: async () => {
      try {
        const response = await axios.get("departments");

        return response.data?.data?.notifications || [];
      } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
      }
    },
    // staleTime: 10 * 60 * 1000,
    // cacheTime: 15 * 60 * 1000,
    refetchOnWindowFocus: false,
  };
}
