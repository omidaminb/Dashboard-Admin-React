import {
  axioshttpServiceRequest,
  axioshttpServiceInterceptoredRequest,
} from "./requestService";

export const fetchCourses = async () => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: `/courses`,
  });
};

export const fetchCourseList = async (page, pageSize, filters = {}) => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: "/courses",
    params: {
      page,
      limit: pageSize,
      search: filters.search,
      sort: filters.sort,
      levels: filters.levels,
      category: filters.category,
    },
  });
};

export const fetchCourseById = async (id) => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: `/courses/${id}`,
  });
};

export const deleteCourse = async (id) => {
  return axioshttpServiceInterceptoredRequest({
    method: "DELETE",
    url: `/courses/${id}`,
  });
};

export const addCourse = async (data) => {
  return axioshttpServiceInterceptoredRequest({
    method: "post",
    url: `/courses/`,
    data,
  });
};

export const updateCourse = async ({ id, ...data }) => {
  return axioshttpServiceInterceptoredRequest({
    method: "PUT",
    url: `/courses/${id}`,
    data,
  });
};

// Login / register user

export const registerUser = async (newUser) => {
  return axioshttpServiceRequest({
    method: "POST",
    url: `/register`,
    data: newUser,
  });
};

export const loginUser = async (newUser) => {
  return axioshttpServiceRequest({
    method: "POST",
    url: `/login`,
    data: newUser,
  });
};
