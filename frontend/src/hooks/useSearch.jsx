import { useState, useMemo } from 'react';

export const useSearch = (items, searchFields = ['title', 'content']) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return items;

    const query = searchQuery.toLowerCase();
    return items.filter(item =>
      searchFields.some(field =>
        item[field]?.toLowerCase().includes(query)
      )
    );
  }, [items, searchQuery, searchFields]);

  return {
    searchQuery,
    setSearchQuery,
    filteredItems,
    hasResults: filteredItems.length > 0,
    resultsCount: filteredItems.length
  };
};