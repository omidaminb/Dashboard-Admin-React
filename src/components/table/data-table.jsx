// components/table/data-table.jsx
import React from "react";

const DataTable = ({ columns, data, renderRow }) => {
  return (
    <table className="table table-striped" style={{ minWidth: "200px" }}>
      <thead>
        <tr>
          {columns.map((col, index) => (
            <th key={index} className={col.className}>
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{data?.map((item, index) => renderRow(item, index))}</tbody>
    </table>
  );
};

export default DataTable;
