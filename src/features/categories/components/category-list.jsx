import React from "react";
import Pagination from "../../../components/pagination";
import { useSelectedItem } from "../../../context/Selected-Item-Context/selected-item-context";
import { AiOutlineDelete } from "react-icons/ai";
import { FiEdit } from "react-icons/fi";

const CategoryList = ({
  categoriesData,
  totalPages,
  isFetching,
  deleteCategory,
  setShowAddCategory,
}) => {
  const { setSelectedItem } = useSelectedItem(); // گرفتن اطلاعات کورس برای ادیت

  const handleEdit = (category) => {
    setShowAddCategory(true);

    setSelectedItem((prev) => ({
      ...prev,
      course: category,
    }));
  };

  // فقط وقتی دیتا نداریم لودینگ نشون بده
  // if (!categoriesData) {
  //   return <p>در حال دریافت اطلاعات...</p>;
  // }
  if (isFetching) {
    return <p>در حال دریافت اطلاعات...</p>;
  }

  return (
    <>
      <div className="row">
        <div className="col-12">
          <div className="card table-card">
            <div
              className="table-container d-flex flex-column justify-content-between"
              style={{
                overflowX: "auto",
                width: "100%",
                position: "relative",
              }}
            >
              {/* overlay شفاف موقع آپدیت */}
              {isFetching && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(255,255,255,0.5)",
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                >
                  ... در حال دریافت اطلاعات
                </div>
              )}
              {!isFetching && categoriesData.length > 0 && (
                <>
                  <table
                    className="table table-striped"
                    style={{ minWidth: "200px" }}
                  >
                    <thead>
                      <tr>
                        <th className="th-name">نام</th>
                        <th className="th-level">سطح</th>
                        <th className="th-operation">عملیات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoriesData?.map((category, index) => {
                        return (
                          <tr key={index}>
                            <td>{category.title}</td>
                            <td>
                              {category.level === 1
                                ? "مقدماتی"
                                : category.level === 2
                                  ? "متوسط"
                                  : category.level === 3
                                    ? "پیشرفته"
                                    : "حرفه ای"}
                            </td>
                            <td className="table-action">
                              <a
                                className="ms-2"
                                onClick={() => handleEdit(category)}
                              >
                                <FiEdit style={{ fontSize: "26px" }} />
                              </a>
                              <a
                                className="ms-2"
                                onClick={() => deleteCategory(category.id)}
                              >
                                <AiOutlineDelete style={{ fontSize: "30px" }} />
                              </a>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="card-footer pagination-container">
                    <Pagination totalPages={totalPages} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategoryList;
