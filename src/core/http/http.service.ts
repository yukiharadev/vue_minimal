import {
    API_BASE_URL,
    API_CONNECT_TIMEOUT,
    API_REFRESH_TOKEN_PATH,
} from '@/configs/constants/api.constant';
import type { AxiosInstance } from 'axios';
import type { BasePaginationResponse } from '../models/base-pagination-response';
import type { BaseResponse } from '../models/base-response';
import { AxiosFactory } from './axios.factory';

class HttpService {
    private readonly axiosInstance: AxiosInstance;
    private accessToken: string | null = null;
    private refreshToken: string | null = null;

    constructor() {
        this.axiosInstance = new AxiosFactory().create(
            API_BASE_URL,
            API_CONNECT_TIMEOUT,
            {
                refreshPath: API_REFRESH_TOKEN_PATH,
                getAccessToken: () => this.accessToken,
                getRefreshToken: () => this.refreshToken,
                onTokenRefreshed: (tokens) => {
                    this.accessToken = tokens.accessToken;
                    this.refreshToken = tokens.refreshToken ?? this.refreshToken;
                },
                onRefreshFailed: () => {
                    this.clearAuthTokens();
                },
            }
        );
    }

    public setAuthTokens(accessToken: string, refreshToken: string): void {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
    }

    public clearAuthTokens(): void {
        this.accessToken = null;
        this.refreshToken = null;
    }

    public async get<T>(
        url: string,
        params?: Record<string, any> | null,
        signal?: AbortSignal
    ): Promise<BaseResponse<T>> {
        const response = await this.axiosInstance.get<BaseResponse<T>>(url, {
            params: params ?? undefined,
            signal,
        });
        return response.data;
    }

    public async getPagination<T>(
        url: string,
        params?: Record<string, any> | null,
        signal?: AbortSignal
    ): Promise<BasePaginationResponse<T>> {
        const response = await this.axiosInstance.get<BasePaginationResponse<T>>(url, {
            params: params ?? undefined,
            signal,
        });
        return response.data;
    }

    public async post<T>(
        url: string,
        payload: Record<string, any> | null,
        signal?: AbortSignal
    ): Promise<BaseResponse<T>> {
        const response = await this.axiosInstance.post<BaseResponse<T>>(url, payload, {
            signal,
        });
        return response.data;
    }

    public async upload<T>(
        url: string,
        payload: FormData,
        signal?: AbortSignal
    ): Promise<T> {
        const response = await this.axiosInstance.post<T>(url, payload, {
            signal,
        });
        return response.data;
    }

    public async put<T>(
        url: string,
        payload: Record<string, any> | null,
        signal?: AbortSignal
    ): Promise<BaseResponse<T>> {
        const response = await this.axiosInstance.put<BaseResponse<T>>(url, payload, {
            signal,
        });
        return response.data;
    }

    public async patch<T>(
        url: string,
        payload: Record<string, any> | null,
        signal?: AbortSignal
    ): Promise<BaseResponse<T>> {
        const response = await this.axiosInstance.patch<BaseResponse<T>>(url, payload, {
            signal,
        });
        return response.data;
    }

    public async delete<T>(
        url: string,
        signal?: AbortSignal
    ): Promise<T> {
        const response = await this.axiosInstance.delete<T>(url, {
            signal,
        });
        return response.data;
    }
}

const httpService = new HttpService();

export { HttpService };
export default httpService;