import React from 'react';
import {
  useTable,
  useGlobalFilter,
  useSortBy,
  usePagination,
} from 'react-table';

function GlobalFilter({ preGlobalFilteredRows, globalFilter, setGlobalFilter }) {
  const count = preGlobalFilteredRows.length;

  return (
    <div className="mb-4">
      <input
        type="text"
        className="form-control border border-[#a1572f] px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#737300]"
        value={globalFilter || ''}
        onChange={e => setGlobalFilter(e.target.value || undefined)}
        placeholder={`Search ${count} records...`}
      />
    </div>
  );
}

const AdminTable = ({ tableHeaders = [], tableData = [] }) => {
  const data = React.useMemo(() => (tableData.length ? tableData : []), [tableData]);
  const columns = React.useMemo(() => (tableHeaders.length ? tableHeaders : []), [tableHeaders]);

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    state,
    preGlobalFilteredRows,
    setGlobalFilter,
    page,
    canPreviousPage,
    canNextPage,
    pageOptions,
    nextPage,
    previousPage,
    setPageSize,
  } = useTable(
    { columns, data, initialState: { pageSize: 10} },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  return (
    <div className="w-full px-4 mt-10">
      {/* Search Input */}
      <GlobalFilter
        preGlobalFilteredRows={preGlobalFilteredRows}
        globalFilter={state.globalFilter}
        setGlobalFilter={setGlobalFilter}
      />

      {/* Table */}
      <div className="overflow-x-auto mt-4">
        <table {...getTableProps()} className="min-w-full border border-gray-300 text-sm">
          <thead className="text-white" style={{ backgroundColor: "#a1572f" }}>
            {headerGroups.map((headerGroup, index) => (
              <tr {...headerGroup.getHeaderGroupProps()} key={index}>
                {headerGroup.headers.map((column, colIndex) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    key={colIndex}
                    className="px-4 py-3 text-center font-semibold border border-gray-300"
                  >
                    {column.render('Header')}
                    <span>
                      {column.isSorted
                        ? column.isSortedDesc
                          ? ' 🔽'
                          : ' 🔼'
                        : ''}
                    </span>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody {...getTableBodyProps()} className="bg-white">
            {page.map((row, i) => {
              prepareRow(row);
              return (
                <tr {...row.getRowProps()} key={i} className="hover:bg-gray-100">
                  {row.cells.map((cell, cellIndex) => (
                    <td
                      {...cell.getCellProps()}
                      key={cellIndex}
                      className="px-4 py-2 text-center border border-gray-300"
                    >
                      {cell.render('Cell')}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row sm:justify-between items-center mt-6 gap-4">
        <div className="flex space-x-2">
          <button
            className="px-4 py-2 rounded text-white disabled:opacity-50"
            style={{ backgroundColor: "#a1572f" }}
            onMouseOver={e => (e.currentTarget.style.backgroundColor = "#737300")}
            onMouseOut={e => (e.currentTarget.style.backgroundColor = "#a1572f")}
            onClick={() => previousPage()}
            disabled={!canPreviousPage}
          >
            Previous
          </button>
          <button
            className="px-4 py-2 rounded text-white disabled:opacity-50"
            style={{ backgroundColor: "#a1572f" }}
            onMouseOver={e => (e.currentTarget.style.backgroundColor = "#737300")}
            onMouseOut={e => (e.currentTarget.style.backgroundColor = "#a1572f")}
            onClick={() => nextPage()}
            disabled={!canNextPage}
          >
            Next
          </button>
        </div>

        <div>
          <span>
            Page{' '}
            <strong>
              {state.pageIndex + 1} of {pageOptions.length}
            </strong>
          </span>
        </div>

        <div>
          <select
            className="px-3 py-2 border rounded bg-white"
            style={{ borderColor: "#a1572f", color: "#a1572f" }}
            onMouseOver={e => (e.currentTarget.style.color = "#737300")}
            onMouseOut={e => (e.currentTarget.style.color = "#a1572f")}
            value={state.pageSize}
            onChange={e => setPageSize(Number(e.target.value))}
          >
            {[5, 10, 20].map(pageSize => (
              <option key={pageSize} value={pageSize}>
                Show {pageSize}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default AdminTable;
