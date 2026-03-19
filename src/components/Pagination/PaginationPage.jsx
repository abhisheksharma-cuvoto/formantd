"use client";

import { Pagination } from "antd";

function PaginationPage({ methods }) {
  const { setPage } = methods;

  return (
    <Pagination
      size="large"
      defaultCurrent={1}
      total={500}
      showSizeChanger={false}
      onChange={(page) => {
        setPage(page);
      }}
    />
  );
}

export default PaginationPage;
