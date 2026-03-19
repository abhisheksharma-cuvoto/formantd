"use client";

import { usePagination } from "@/components/hooks/usePagination";
import PaginationPage from "@/components/Pagination/PaginationPage";
import Card from "@/components/Pagination/Card";

const setUrl = (limit, page) => {
  return `https://api.thecatapi.com/v1/images/search?limit=${limit}&page=${page}`;
};

function Pagination() {
  const { data, loading, setPage } = usePagination(setUrl);

  return (
    <main className="min-h-screen flex justify-center">
      <div className="flex flex-col items-center gap-4 py-10">
        <PaginationPage methods={{ setPage }} />
        {loading ? (
          <div className="text-2xl font-semibold">Loader</div>
        ) : (
          <section className="grid grid-cols-2 gap-5 md:grid-cols-3">
            {data.map((data) => (
              <Card key={data.id} catData={data} />
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default Pagination;
