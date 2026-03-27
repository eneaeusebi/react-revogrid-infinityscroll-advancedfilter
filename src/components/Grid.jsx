import { RevoGrid } from "@revolist/react-datagrid";
import { useMemo } from "react";

import {
  AdvanceFilterPlugin,
  InfinityScrollPlugin,
} from "@revolist/revogrid-pro";

function Grid() {
  const columns = useMemo(
    () => [
      {
        name: "#",
        prop: "row",
      },
      {
        name: "🆔 KEY",
        prop: "key",
      },
      {
        name: "Title",
        prop: "title",
        size: 350,
      },
      {
        name: "Author",
        prop: "author_name",
        filter: ["selection"],
        size: 350,
      },
    ],
    [],
  );

  return (
    <RevoGrid
      columns={columns}
      additionalData={useMemo(
        () => ({
          infinityScroll: {
            chunkSize: 50, // Number of rows per chunk
            bufferSize: 100, // How many rows to keep in buffer
            preloadThreshold: 0.8, // When to start loading more data (0-1)
            //total: 1000, // Optional: total number of rows
            loadData: async (skip, limit, order, filter) => {
              const page = Math.floor(skip / limit) + 1;
              const authname = filter?.author_name?.value;
              const author_filter =
                !!authname && authname.size
                  ? `&author=${[...authname].join(",")}`
                  : "";
              const url = `https://openlibrary.org/search.json?page=${page}&limit=${limit}${author_filter}&q=the call of cthulhu`;

              const response = await fetch(url);
              const list = await response.json();
              return list.docs.map((e, i) => ({ row: i + skip, ...e }));
            },
          },
        }),
        [],
      )}
      plugins={[InfinityScrollPlugin, AdvanceFilterPlugin]}
    />
  );
}

export default Grid;
