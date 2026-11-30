import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { Profile } from '@/types';

function getInitials(name: string): string {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
}

interface UseProfileResult {
  profile: Profile | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
  updateProfile: (updates: { full_name?: string; university?: string }) => Promise<boolean>;
}

export function useProfile(): UseProfileResult {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      const { data, error: err } = await supabase
        .from('profiles')
        .select('id, full_name, university')
        .eq('id', user.id)
        .maybeSingle();

      if (cancelled) return;

      if (err) {
        setError(err.message);
        setProfile(null);
      } else if (data) {
        setError(null);
        setProfile({
          id: data.id,
          fullName: data.full_name,
          email: user.email ?? '',
          university: data.university,
          avatarInitials: getInitials(data.full_name),
        });
      } else {
        setError(null);
        setProfile(null);
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [user, refreshKey]);

  const updateProfile = useCallback(
    async (updates: { full_name?: string; university?: string }): Promise<boolean> => {
      if (!user) return false;
      const { error } = await supabase
        .from('profiles')
        .update({
          ...(updates.full_name !== undefined && { full_name: updates.full_name }),
          ...(updates.university !== undefined && { university: updates.university }),
        })
        .eq('id', user.id);

      if (error) {
        console.log('PROFILE UPDATE ERROR:', error);
        setError(error.message);
        return false;
      }
      refetch();
      return true;
    },
    [user, refetch]
  );

  return { profile, loading, error, refetch, updateProfile };
}
