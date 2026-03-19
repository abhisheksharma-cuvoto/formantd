"use client";

import { useEffect, useState } from "react";

const limit = 10;

export const usePagination = (getUrl) => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      if (hasMore) {
        const res = await fetch(getUrl(limit, page));
        const data = await res.json();

        if (!data || data.length == 0) {
          setHasMore(false);
          setLoading(false);
          return;
        }

        setData(data);
        setLoading(false);
      }
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchData();
  }, [page]);

  return {
    data,
    page,
    setPage,
    loading,
    error,
  };
};
