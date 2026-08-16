import axios, {
  AxiosError,
  AxiosInstance,
  InternalAxiosRequestConfig,
} from 'axios';
import type {
  Applicant,
  ApplicantFilters,
  PaginatedResponse,
  User,
  UserRole,
} from './types';

const API_BASE_URL = import.meta.env.VITE_API_URL;

type ForcedLogoutListener = () => void;
const forcedLogoutListeners = new Set<ForcedLogoutListener>();

export const authEvents = {
  onForcedLogout: (listener: ForcedLogoutListener) => {
    forcedLogoutListeners.add(listener);
    return () => forcedLogoutListeners.delete(listener);
  },
  emitForcedLogout: () => {
    forcedLogoutListeners.forEach((listener) => listener());
  },
};

const AUTH_ENDPOINTS = new Set([
  '/auth/login/',
  '/auth/register/',
  '/auth/logout/',
  '/auth/refresh/',
]);

const normalizePathname = (url?: string) => {
  if (!url) return '';
  try {
    return new URL(url, API_BASE_URL).pathname;
  } catch {
    return url;
  }
};

const http: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

const refreshHttp = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

let refreshPromise: Promise<void> | null = null;

const refreshSession = async () => {
  if (!refreshPromise) {
    refreshPromise = refreshHttp
      .post('/auth/refresh/')
      .then(() => undefined)
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

interface RetriableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetriableRequest | undefined;
    const status = error.response?.status;
    const path = normalizePathname(originalRequest?.url);

    if (
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      !AUTH_ENDPOINTS.has(path)
    ) {
      originalRequest._retry = true;
      try {
        await refreshSession();
        return http(originalRequest);
      } catch (refreshError) {
        authEvents.emitForcedLogout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

interface AuthResponse {
  user: User;
}

const toQueryParams = (params?: Record<string, unknown>) => {
  if (!params) return undefined;
  return Object.entries(params).reduce<Record<string, string | number>>(
    (acc, [key, value]) => {
      if (value === undefined || value === null || value === '') {
        return acc;
      }
      acc[key] =
        typeof value === 'boolean'
          ? value
            ? 'true'
            : 'false'
          : (value as string | number);
      return acc;
    },
    {}
  );
};

const formatApplicantFilters = (filters?: ApplicantFilters) => {
  if (!filters) return undefined;
  const { status, gender, has_dspi_certificate, ...rest } = filters;

  return toQueryParams({
    ...rest,
    status: status ? status.toUpperCase() : undefined,
    gender: gender ? gender.toUpperCase() : undefined,
    has_dspi_certificate:
      typeof has_dspi_certificate === 'boolean'
        ? has_dspi_certificate
        : has_dspi_certificate,
  });
};

const multipartConfig = (data: unknown) =>
  data instanceof FormData
    ? { headers: { 'Content-Type': 'multipart/form-data' } }
    : undefined;

const authApi = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await http.post('/auth/login/', { email, password });
    return response.data;
  },
  logout: async () => {
    await http.post('/auth/logout/');
  },
  register: async (payload: unknown): Promise<AuthResponse> => {
    const response = await http.post('/auth/register/', payload);
    return response.data;
  },
  refresh: refreshSession,
  getMe: async (): Promise<User> => {
    const response = await http.get('/auth/me/');
    return response.data;
  },
};

const applicantsApi = {
  list: async (filters?: ApplicantFilters) => {
    const response = await http.get('/applicants/', {
      params: formatApplicantFilters(filters),
    });
    return response.data as PaginatedResponse<Applicant>;
  },
  get: async (id: number) => {
    const response = await http.get(`/applicants/${id}/`);
    return response.data as Applicant;
  },
  create: async (payload: FormData | Record<string, unknown>) => {
    const response = await http.post(
      '/applicants/',
      payload,
      multipartConfig(payload)
    );
    return response.data;
  },
  update: async (id: number, payload: Partial<Applicant> | FormData) => {
    const response = await http.patch(
      `/applicants/${id}/`,
      payload,
      multipartConfig(payload)
    );
    return response.data;
  },
  delete: async (id: number) => {
    await http.delete(`/applicants/${id}/`);
  },
  downloadResume: async (id: number) => {
    const response = await http.get(`/applicants/${id}/resume/`, {
      responseType: 'blob',
    });
    return response.data as Blob;
  },
};

const usersApi = {
  list: async (page = 1, search?: string) => {
    const response = await http.get('/users/', {
      params: toQueryParams({
        page,
        search,
      }),
    });
    return response.data as PaginatedResponse<User>;
  },
  get: async (id: number) => {
    const response = await http.get(`/users/${id}/`);
    return response.data as User;
  },
  update: async (id: number, payload: Partial<User>) => {
    const response = await http.patch(`/users/${id}/`, payload);
    return response.data as User;
  },
  updateRole: async (id: number, role: UserRole) => {
    return usersApi.update(id, { base_role: role });
  },
  delete: async (id: number) => {
    await http.delete(`/users/${id}/`);
  },
};

const profileApi = {
  get: authApi.getMe,
  update: async (payload: Partial<Pick<User, 'first_name' | 'last_name'>>) => {
    const response = await http.patch('/auth/me/', payload);
    return response.data as User;
  },
};

export const api = {
  auth: authApi,
  applicants: applicantsApi,
  users: usersApi,
  profile: profileApi,
};

export * from './types';
export { API_BASE_URL };
export default api;
