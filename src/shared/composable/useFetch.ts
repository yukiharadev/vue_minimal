import { ref, shallowRef } from "vue";
import axios from "axios";
import httpService from "@/core/http/http.service";
import type { BasePaginationResponse } from "@/core/models/base-pagination-response";


interface UseFetchOptions<T> {
  immediate?: boolean;
  params?: Record<string, unknown> | null;
  onSuccess?: (data: T) => void;
  onError?: (error: unknown) => void;
}

const useFetch = <T>(url: string, options: UseFetchOptions<T> = {}) => {
  const { immediate = true, params = null, onSuccess, onError } = options;

  const data = shallowRef<T | null>(null);
  const isPending = ref(false);
  const error = ref<unknown>(null);

  let abortController: AbortController | null = null;

  const execute = async (overrideParams?: Record<string, unknown> | null) => {
    abortController?.abort();
    abortController = new AbortController();

    isPending.value = true;
    error.value = null;

    try {
      const response = await httpService.get<T>(
        url,
        overrideParams ?? params,
        abortController.signal
      );
      data.value = response.data;
      onSuccess?.(response.data);
    } catch (err) {
      if (axios.isCancel(err)) return;
      error.value = err;
      onError?.(err);
      throw err;
    } finally {
      isPending.value = false;
    }
  };

  const abort = () => {
    abortController?.abort();
    isPending.value = false;
  };

  if (immediate) execute();

  return { data, isPending, error, execute, abort };
};


interface UseFetchListOptions<T> {
  immediate?: boolean;
  params?: Record<string, unknown> | null;
  onSuccess?: (data: T[]) => void;
  onError?: (error: unknown) => void;
}

const useFetchList = <T>(url: string, options: UseFetchListOptions<T> = {}) => {
  const { immediate = true, params = null, onSuccess, onError } = options;

  const data = shallowRef<T[]>([]);
  const pagination = ref<BasePaginationResponse<T>["pagination"] | null>(null);
  const isPending = ref(false);
  const error = ref<unknown>(null);

  let abortController: AbortController | null = null;

  const execute = async (overrideParams?: Record<string, unknown> | null) => {
    abortController?.abort();
    abortController = new AbortController();

    isPending.value = true;
    error.value = null;

    try {
      const response = await httpService.getPagination<T>(
        url,
        overrideParams ?? params,
        abortController.signal
      );
      data.value = response.data;
      pagination.value = response.pagination;
      onSuccess?.(response.data);
    } catch (err) {
      if (axios.isCancel(err)) return;
      error.value = err;
      onError?.(err);
      throw err;
    } finally {
      isPending.value = false;
    }
  };

  const abort = () => {
    abortController?.abort();
    isPending.value = false;
  };

  if (immediate) execute();

  return { data, pagination, isPending, error, execute, abort };
};

export { useFetch, useFetchList };
