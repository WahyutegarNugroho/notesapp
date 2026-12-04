import useSWR from 'swr';
import { useAuth } from '../contexts/AuthContext';
import { apiFetch } from '../utils/apiFetch';

export interface UserTag {
  id: number;
  name: string;
}

export const useTags = () => {
  const { user } = useAuth();
  const { data, error, isLoading, mutate } = useSWR<{ tags: UserTag[] }>(
    user ? '/api/tags' : null,
    (url: string) => apiFetch(url)
  );

  return {
    tags: data?.tags ?? [],
    isLoading,
    error,
    mutateTags: mutate,
  };
};
