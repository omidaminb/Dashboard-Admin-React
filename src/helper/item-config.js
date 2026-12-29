import { addCourse, deleteCourse, updateCourse } from "../core/serviceApi";

// تعریف کانفیگ هر آیتم
export const itemConfig = {
  course: {
    add: { mutationFn: addCourse, queryKey: ["courses"] },
    edit: { mutationFn: updateCourse, queryKey: ["courses"] },
    delete: { mutationFn: deleteCourse, queryKey: ["courses"] },
  },
  // user: {
  //   add: { mutationFn: addUser, queryKey: "users" },
  //   edit: { mutationFn: updateUser, queryKey: "users" },
  //   delete: { mutationFn: deleteUser, queryKey: "users" },
  // },
  // admin: {
  //   add: { mutationFn: addAdmin, queryKey: "admins" },
  //   edit: { mutationFn: updateAdmin, queryKey: "admins" },
  //   delete: { mutationFn: deleteAdmin, queryKey: "admins" },
  // },
};
