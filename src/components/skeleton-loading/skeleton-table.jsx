import React from "react";
import DefaultSkeletonLoading from "./default-skeleton-loading";
import Loader from "./loader";
import "./skeleton-loading.css";

const SkeletonTable = ({ rows = 10, columns }) => {
  return (
    <table className="" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {columns.map((col, index) => (
            <th
              key={index}
              className={col.className}
              style={{ padding: "14px 16px" }}
            >
              {col.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {[...Array(rows)].map((_, index) => (
          <tr
            key={index}
            style={{
              opacity: 1 - (index / rows) * 1,
            }}
          >
            <td style={{ padding: "14px 16px" }}>
              <DefaultSkeletonLoading
                height="18px"
                width="80%"
                borderRadius="10px"
              />
            </td>
            <td style={{ padding: "14px 16px" }}>
              <DefaultSkeletonLoading
                height="18px"
                width="70%"
                borderRadius="10px"
              />
            </td>
            <td style={{ padding: "14px 16px" }}>
              <DefaultSkeletonLoading
                height="18px"
                width="70%"
                borderRadius="10px"
              />
            </td>
            <td style={{ padding: "14px 16px" }}>
              <DefaultSkeletonLoading
                height="18px"
                width="70%"
                borderRadius="10px"
              />
            </td>
            <td className="table-action" style={{ padding: "14px 16px" }}>
              <Loader size="0.6px" color="#6c757d" classes="m-0" />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SkeletonTable;
