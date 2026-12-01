import { useEffect, useState } from 'react';

export const useHomepageContent = () => {
  const [content, setContent] = useState<any>({});

  useEffect(() => {
    let isMounted = true;
    fetch('/api/homepage')
      .then((response) => response.json())
      .then((data) => {
        if (isMounted && data.success && data.content) setContent(data.content);
      })
      .catch(() => {});

    return () => { isMounted = false; };
  }, []);

  return content;
};
