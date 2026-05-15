export type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
};

export type ApiSuccess<T> = {
  success: boolean;
  data: T;
};

export type SyncUserResponse = {
  success: boolean;
  data: {
    id: string;
    email: string;
    username: string;
  };
};


export type QuotesData = {
  quote: string
  author: string
  work?: string
  categories?: string[]
}