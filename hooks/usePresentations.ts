import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';
import { Presentation, PresentationFileType } from '@/types';

interface UsePresentationsResult {
  presentations: Presentation[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

function mapRow(row: {
  id: string;
  title: string;
  subject: string;
  file_name: string;
  file_path: string;
  file_type: string;
  created_at: string;
}): Presentation {
  return {
    id: row.id,
    title: row.title,
    fileName: row.file_name,
    fileType: row.file_type as PresentationFileType,
    subject: row.subject as Presentation['subject'],
    filePath: row.file_path,
    createdAt: row.created_at,
  };
}

export function usePresentations(): UsePresentationsResult {
  const { user } = useAuth();
  const [presentations, setPresentations] = useState<Presentation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refetch = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    if (!user) {
      setPresentations([]);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    (async () => {
      const { data, error: err } = await supabase
        .from('presentations')
        .select('id, title, subject, file_name, file_path, file_type, created_at')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
        console.log('FETCHED PRESENTATIONS:', data);
        console.log('FETCH ERROR:', err);
        console.log('CURRENT USER ID:', user.id);

      if (cancelled) return;

      if (err) {
        setError(err.message);
        setPresentations([]);
      } else {
        setError(null);
        setPresentations((data ?? []).map(mapRow));
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [user, refreshKey]);

  return { presentations, loading, error, refetch };
}
