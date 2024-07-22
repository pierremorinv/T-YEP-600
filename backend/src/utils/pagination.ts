import { Config } from "../config";

export type Pagination = { hasNextPage: boolean; nextCursor?: number };

interface Paginable {
  id: number;
}

export function parsePaginatedResult<T extends Paginable>(
  config: Config,
  data: T[],
): { data: T[]; pagination: Pagination } {
  if (data.length === 0) {
    return { data, pagination: { hasNextPage: false } };
  }

  const hasNextPage = data.length > config.PAGINATION_SIZE;
  const pagination = {
    hasNextPage,
    nextCursor: hasNextPage ? data[0].id : undefined,
  };
  if (pagination.hasNextPage) {
    data = data.slice(1);
  }

  return { data, pagination };
}
