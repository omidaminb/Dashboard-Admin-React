import React from "react";
import Pagination from "../../../components/pagination";
import { AiOutlineDelete } from "react-icons/ai";
import { FiEdit, FiEye } from "react-icons/fi";
import DataTable from "../../../components/table/data-table";
import { Link } from "react-router";
import { CategoryTableColumns } from "../../../helper/course-detail";
import SkeletonTable from "../../../components/skeleton-loading/skeleton-table";
import NotResulsFound from "../../../components/not-resuls-found";

const CategoryList = ({
  pageSize,
  categoriesData,
  totalPages,
  isFetching,
  handleEditToggle,
  handleDeleteToggle,
}) => {
  return (
    <>
      <div className="row flex-grow-1">
        <div className="col-12 table-wrapper">
          <div className="card table-card h-100">
            <div
              className="table-container d-flex flex-column justify-content-between gap-5"
              style={{
                overflowX: "auto",
                width: "100%",
                position: "relative",
              }}
            >
              {isFetching ? (
                <SkeletonTable rows={pageSize} columns={CategoryTableColumns} />
              ) : categoriesData.length < 1 ? (
                <NotResulsFound />
              ) : (
                <DataTable
                  columns={CategoryTableColumns}
                  data={categoriesData}
                  renderRow={(category, index) => (
                    <tr key={index}>
                      <td style={{ fontWeight: "800" }}>{category.title}</td>
                      <td>
                        {category.level === 1
                          ? "مقدماتی"
                          : category.level === 2
                            ? "متوسط"
                            : category.level === 3
                              ? "پیشرفته"
                              : "حرفه ای"}
                      </td>
                      <td style={{ fontWeight: "800" }}>
                        {category.averageRating}
                      </td>
                      <td>
                        {category.category === "frontend"
                          ? "فرانت اند"
                          : category.category === "backend"
                            ? "بک‌اند"
                            : category.category === "language"
                              ? "زبان برنامه نویسی"
                              : category.category === "devops"
                                ? "زیرساخت و دواپس"
                                : "موبایل"}
                      </td>
                      <td className="table-action">
                        <a
                          className="ms-2"
                          onClick={() => handleEditToggle(category)}
                        >
                          <FiEdit style={{ fontSize: "26px" }} />
                        </a>
                        <a
                          className="ms-2"
                          onClick={() => handleDeleteToggle(category)}
                        >
                          <AiOutlineDelete style={{ fontSize: "30px" }} />
                        </a>
                        <Link to={`/courses/${category.id}`} className="ms-2">
                          <FiEye style={{ fontSize: "30px" }} />
                        </Link>
                      </td>
                    </tr>
                  )}
                />
              )}

              <div className="card-footer pagination-container">
                <Pagination totalPages={totalPages} isFetching={isFetching} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryList;
