import { useAxios } from "@/hooks/useAxios";

//Beneficiary System API Routes
// Fetch all users
export function GetAllUsers() {
  const axios = useAxios();
  return {
    queryKey: ["users"],
    queryFn: async () => {
      try {
        const response = await axios.get("users");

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

// Fetch all ministries
export function Min() {
  const axios = useAxios();
  return {
    queryKey: ["Ministry"],
    queryFn: async () => {
      try {
        const response = await axios.get("contacts/ministries");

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

// Fetch all entities
export function Entitie() {
  const axios = useAxios();
  return {
    queryKey: ["Entitie"],
    queryFn: async () => {
      try {
        const response = await axios.get("contacts/entities");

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

// Fetch all departments
export function Departments() {
  const axios = useAxios();
  return {
    queryKey: ["departments"],
    queryFn: async () => {
      try {
        const response = await axios.get("departments");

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
