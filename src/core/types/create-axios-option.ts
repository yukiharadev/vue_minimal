import { RefreshResponse } from "./refresh-response";

export type CreateAxiosOptions = {
    refreshPath: string;
    getAccessToken: () => string | null;
    getRefreshToken: () => string | null;
    onTokenRefreshed: (tokens: RefreshResponse) => void;
    onRefreshFailed?: () => void;
};