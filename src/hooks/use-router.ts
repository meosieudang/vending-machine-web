import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

// ----------------------------------------------------------------------

export function useRouter() {
  const navigate = useNavigate();

  const router = useMemo(
    () => ({
      back: () => navigate(-1),
      forward: () => navigate(1),
      reload: () => window.location.reload(),
      push: (href: string, state?: any) => navigate(href, { state }),
      replace: (href: string, state?: any) => navigate(href, { replace: true, state }),
    }),
    [navigate]
  );

  return router;
}
