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

export const fetchCourseById = async (id) => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: `/courses/${id}`,
  });
};

export const fetchCategoryList = async (page, pageSize) => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: `/courses?page=${page}&limit=${pageSize}`,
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

export const fetchUsers = async () => {
  return axioshttpServiceInterceptoredRequest({
    method: "GET",
    url: `/users`,
  });
};

export const updateUser = async ({ id, ...data }) => {
  return axioshttpServiceInterceptoredRequest({
    method: "PUT",
    url: `/users/${id}`,
    data,
  });
};
