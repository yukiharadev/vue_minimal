export type BasePaginationResponse<T> = {
    success: boolean;
    message: string;
    data: T[];
    pagination: {
        total: number;
        page: number;
        pageSize: number;
        totalPages: number;
    };
}