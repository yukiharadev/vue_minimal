import axios, {
    AxiosError,
    AxiosInstance as AxiosInstanceType,
} from 'axios';
import { CreateAxiosOptions } from '../types/create-axios-option';
import { RefreshResponse } from '../types/refresh-response';
import { RetryableRequestConfig } from '../types/retry-request-config';


const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
};

export class AxiosFactory {
    private _createAuthInstance(baseURL: string, connectTimeout: number): AxiosInstanceType {
        return axios.create({
            baseURL,
            timeout: connectTimeout,
            headers: DEFAULT_HEADERS,
        });
    }

    create(baseURL: string, connectTimeout: number, options: CreateAxiosOptions): AxiosInstanceType {
        const authInstance = this._createAuthInstance(baseURL, connectTimeout);

        let refreshPromise: Promise<RefreshResponse> | null = null;

        const instance: AxiosInstanceType = axios.create({
            baseURL,
            timeout: connectTimeout,
            headers: DEFAULT_HEADERS,
        });

        instance.interceptors.request.use((config) => {
            const accessToken = options.getAccessToken();
            if (accessToken) {
                config.headers.Authorization = `Bearer ${accessToken}`;
            }
            return config;
        });

        instance.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest = error.config as RetryableRequestConfig  | undefined;
                const statusCode = error.response?.status;

                if (!originalRequest || statusCode !== 401 || originalRequest._retry) {
                    return Promise.reject(error);
                }

                const refreshToken = options.getRefreshToken();
                if (!refreshToken) {
                    options.onRefreshFailed?.();
                    return Promise.reject(error);
                }

                originalRequest._retry = true;

                if (!refreshPromise) {
                    refreshPromise = authInstance
                        .post<RefreshResponse>(options.refreshPath, { refreshToken })
                        .then((res) => res.data)
                        .finally(() => {
                            refreshPromise = null;
                        });
                }

                try {
                    const newTokens = await refreshPromise;
                    options.onTokenRefreshed(newTokens);
                    originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
                    return instance(originalRequest);
                } catch (refreshError) {
                    options.onRefreshFailed?.();
                    return Promise.reject(refreshError);
                }
            },
        );

        return instance;
    }
}
