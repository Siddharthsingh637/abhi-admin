import React, { useMemo, useState } from "react";

export function AdminTable({
  columns,
  data,
  loading,
  emptyMessage = "No records found.",
  getRowId,
  renderActions,
  pageSize = 10,
}) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [data, page, pageSize]);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="border border-gray-200 bg-white text-sm admin-card">
      <div className="overflow-x-auto">
        <table className="admin-table min-w-full border-collapse text-left text-xs md:text-sm">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-3 py-2 font-medium text-gray-700 ${col.className || ""}`}
                >
                  {col.header}
                </th>
              ))}
              {renderActions && (
                <th className="px-3 py-2 font-medium text-gray-700 text-right">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td
                  colSpan={columns.length + (renderActions ? 1 : 0)}
                  className="px-3 py-4 text-center text-gray-600"
                >
                  Loading...
                </td>
              </tr>
            ) : pageData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (renderActions ? 1 : 0)}
                  className="px-3 py-4 text-center text-gray-600"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageData.map((row, index) => {
                const id = getRowId ? getRowId(row, index) : index;
                return (
                  <tr key={id}>
                    {columns.map((col) => (
                      <td key={col.key} className="px-3 py-2 text-gray-800">
                        {col.render ? col.render(row) : row[col.key] ?? ""}
                      </td>
                    ))}
                    {renderActions && (
                      <td className="px-3 py-2 text-right">
                        {renderActions(row)}
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-gray-200 px-3 py-2 text-xs text-gray-700">
        <div>
          Page {page} of {totalPages}
        </div>
        <div className="space-x-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={page === 1}
            className="admin-button px-2 py-1 border border-gray-300 bg-white text-gray-700 disabled:text-gray-400 disabled:border-gray-200"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={page === totalPages}
            className="admin-button px-2 py-1 border border-gray-300 bg-white text-gray-700 disabled:text-gray-400 disabled:border-gray-200"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

