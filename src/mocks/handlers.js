import { http, HttpResponse, delay } from "msw";
import { v4 as uuidv4 } from "uuid";
import { defaultUsers } from "./fake-users";
import { initialCourses } from "./initial-courses";

const STORAGE_KEY = "fake_users_db";
const TOKENS_STORAGE_KEY = "valid_tokens_db";
const COURSES_STORAGE_KEY = "fake_courses_db";

let users = [];
let protectedCourseIds = [];

const loadUsersFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    users = JSON.parse(stored).users;
  } else {
    users = [...defaultUsers];
  }
};

const saveUsersToStorage = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ users }));
};

loadUsersFromStorage();

const validTokens = new Map();

const loadTokensFromStorage = () => {
  const stored = localStorage.getItem(TOKENS_STORAGE_KEY);
  if (stored) {
    JSON.parse(stored).forEach(([key, value]) => validTokens.set(key, value));
  }
};

const saveTokensToStorage = () => {
  localStorage.setItem(
    TOKENS_STORAGE_KEY,
    JSON.stringify(Array.from(validTokens.entries())),
  );
};

loadTokensFromStorage();

const extractToken = (request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;
  return authHeader.split(" ")[1];
};

const validateToken = (request) => {
  const token = extractToken(request);
  if (!token || !validTokens.has(token)) return null;
  return validTokens.get(token);
};

let courses = [];

const loadCoursesFromStorage = () => {
  const stored = localStorage.getItem(COURSES_STORAGE_KEY);
  if (stored) {
    const data = JSON.parse(stored);
    courses = data.courses;
    if (data.protectedCourseIds) protectedCourseIds = data.protectedCourseIds;
  } else {
    courses = [...initialCourses];
    protectedCourseIds = [courses[0].id, courses[1].id, courses[2].id];
    saveCoursesToStorage();
  }
};

const saveCoursesToStorage = () => {
  localStorage.setItem(
    COURSES_STORAGE_KEY,
    JSON.stringify({ courses, protectedCourseIds }),
  );
};

loadCoursesFromStorage();

export const handlers = [
  // ========== ثبت نام ==========
  http.post("api/fakeServer/register", async ({ request }) => {
    await delay(1500);
    const { email, password, name, mobile } = await request.json();
    const errors = [];
    const normalizedEmail = email.toLowerCase().trim();

    if (users.find((u) => u.email.toLowerCase() === normalizedEmail)) {
      errors.push({ field: "email", message: "ایمیل قبلاً ثبت شده است." });
    }
    if (users.find((u) => u.mobile === mobile)) {
      errors.push({
        field: "mobile",
        message: "شماره موبایل قبلاً ثبت شده است.",
      });
    }
    if (errors.length > 0) {
      return HttpResponse.json(
        { message: "خطا در اطلاعات ورودی", errors, status: 400 },
        { status: 400 },
      );
    }

    const newUser = {
      id: uuidv4(),
      email: normalizedEmail,
      password,
      name,
      mobile,
      role: "admin",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsersToStorage();

    const token = `fake-token-${Date.now()}-${newUser.id}`;
    validTokens.set(token, newUser.id);
    saveTokensToStorage();

    return HttpResponse.json({
      message: "ثبت نام موفقیت آمیز بود.",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        mobile: newUser.mobile,
        role: newUser.role,
      },
      token,
      status: 201,
    });
  }),

  // ========== ورود ==========
  http.post("api/fakeServer/login", async ({ request }) => {
    await delay(1500);
    const { mobile, password } = await request.json();
    const user = users.find(
      (u) =>
        u.mobile === mobile && u.password === password && u.role === "admin",
    );

    if (user) {
      const token = `fake-token-${Date.now()}-${user.id}`;
      validTokens.set(token, user.id);
      saveTokensToStorage();

      return HttpResponse.json({
        message: "ورود موفقیت آمیز بود.",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          mobile: user.mobile,
          role: user.role,
        },
        token,
        status: 200,
      });
    } else {
      return HttpResponse.json(
        { message: "نام کاربری یا رمز عبور نامعتبر است.", status: 401 },
        { status: 401 },
      );
    }
  }),

  // ========== گرفتن لیست ادمین‌ها ==========
  http.get("api/fakeServer/users", async ({ request }) => {
    await delay(1500);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }

    const url = new URL(request.url);
    const role = url.searchParams.get("role") || null;

    let userList = users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      mobile: u.mobile,
      role: u.role,
      createdAt: u.createdAt,
    }));

    if (role) {
      userList = userList.filter((u) => u.role === role);
    }

    return HttpResponse.json({ data: userList, status: 200 });
  }),

  // ========== گرفتن لیست محصولات ==========
  http.get("api/fakeServer/products", async ({ request }) => {
    await delay(1500);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }
    const products = [
      { id: 1, name: "محصول ۱", price: 100000 },
      { id: 2, name: "محصول ۲", price: 200000 },
    ];
    return HttpResponse.json({ data: products, status: 200 });
  }),

  // ========== گرفتن لیست دوره‌ها ==========
  http.get("api/fakeServer/courses", async ({ request }) => {
    await delay(1000);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }

    const url = new URL(request.url);
    const searchTerm =
      url.searchParams.get("search")?.trim().toLowerCase() || "";
    const sortBy = url.searchParams.get("sort") || "default";
    const levels = url.searchParams.get("levels") || "";
    const categories = url.searchParams.get("category") || "";
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = parseInt(url.searchParams.get("limit") || "1000", 10);

    let filteredCourses = [...courses];

    if (searchTerm) {
      filteredCourses = filteredCourses.filter((c) =>
        c.title.toLowerCase().includes(searchTerm),
      );
    }
    if (levels) {
      const levelsArray = levels.split(",").map(Number);
      filteredCourses = filteredCourses.filter((c) =>
        levelsArray.includes(c.level),
      );
    }
    if (categories) {
      const categoriesArray = categories.split(",");
      filteredCourses = filteredCourses.filter((c) =>
        categoriesArray.includes(c.category),
      );
    }

    if (sortBy === "averageRating") {
      filteredCourses.sort((a, b) => b.averageRating - a.averageRating);
    } else if (sortBy === "newest") {
      filteredCourses.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
      );
    }

    const totalRecords = filteredCourses.length;
    const paginatedCourses = filteredCourses.slice(
      (page - 1) * limit,
      page * limit,
    );

    return HttpResponse.json({
      data: paginatedCourses,
      totalRecords,
      page,
      limit,
      totalPages: Math.ceil(totalRecords / limit),
      status: 200,
    });
  }),

  // ========== گرفتن یک دوره با id ==========
  http.get("/api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(800);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }
    const course = courses.find((c) => c.id === params.id);
    if (!course) {
      return HttpResponse.json(
        { message: "دوره مورد نظر یافت نشد.", status: 404 },
        { status: 404 },
      );
    }
    return HttpResponse.json(course);
  }),

  // ========== افزودن دوره ==========
  http.post("api/fakeServer/courses", async ({ request }) => {
    await delay(1200);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }

    const newCourseData = await request.json();
    const normalizedTitle = newCourseData.title.trim().toLowerCase();

    if (courses.find((c) => c.title.trim().toLowerCase() === normalizedTitle)) {
      return HttpResponse.json(
        { message: "امکان افزودن دوره تکراری وجود ندارد.", status: 400 },
        { status: 400 },
      );
    }

    const newCourse = {
      id: uuidv4(),
      title: newCourseData.title,
      level: newCourseData.level,
      description: newCourseData.description || "",
      duration: newCourseData.duration || "",
      chaptersCount: newCourseData.chaptersCount || 0,
      topicsCount: newCourseData.topicsCount || 0,
      reviewsCount: 0,
      averageRating: 0,
      popularity: 0,
      image: newCourseData.image || null,
      category: newCourseData.category || "",
      createdAt: new Date().toISOString(),
    };

    courses.push(newCourse);
    saveCoursesToStorage();

    return HttpResponse.json(
      { message: "دوره با موفقیت اضافه شد.", course: newCourse, status: 201 },
      { status: 201 },
    );
  }),

  // ========== ویرایش دوره ==========
  http.put("api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(1200);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }

    const courseId = params.id;
    if (protectedCourseIds.includes(courseId)) {
      return HttpResponse.json(
        { message: "این دوره قابل ویرایش نیست.", status: 400 },
        { status: 400 },
      );
    }

    const courseIndex = courses.findIndex((c) => c.id === courseId);
    if (courseIndex === -1) {
      return HttpResponse.json(
        { message: "دوره مورد نظر یافت نشد.", status: 404 },
        { status: 404 },
      );
    }

    const updates = await request.json();

    if (updates.title) {
      const normalizedNewTitle = updates.title.trim().toLowerCase();
      if (
        courses.find(
          (c) =>
            c.id !== courseId &&
            c.title.trim().toLowerCase() === normalizedNewTitle,
        )
      ) {
        return HttpResponse.json(
          { message: "عنوان دوره تکراری است.", status: 400 },
          { status: 400 },
        );
      }
    }

    courses[courseIndex] = {
      ...courses[courseIndex],
      ...updates,
      id: courseId,
    };
    saveCoursesToStorage();

    return HttpResponse.json({
      message: "دوره با موفقیت ویرایش شد.",
      course: courses[courseIndex],
      status: 200,
    });
  }),

  // ========== حذف دوره ==========
  http.delete("api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(1000);
    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        { message: "دسترسی غیرمجاز. لطفاً وارد شوید.", status: 401 },
        { status: 401 },
      );
    }

    const courseId = params.id;
    if (protectedCourseIds.includes(courseId)) {
      return HttpResponse.json(
        { message: "این دوره قابل حذف نیست.", status: 400 },
        { status: 400 },
      );
    }

    const courseIndex = courses.findIndex((c) => c.id === courseId);
    if (courseIndex === -1) {
      return HttpResponse.json(
        { message: "دوره مورد نظر یافت نشد.", status: 404 },
        { status: 404 },
      );
    }

    courses.splice(courseIndex, 1);
    saveCoursesToStorage();

    return HttpResponse.json({
      message: "دوره با موفقیت حذف شد.",
      status: 200,
    });
  }),

  // ========== خروج ==========
  http.post("api/fakeServer/logout", async ({ request }) => {
    await delay(500);
    const token = extractToken(request);
    if (token) {
      validTokens.delete(token);
      saveTokensToStorage();
    }
    return HttpResponse.json({ message: "خروج موفقیت آمیز بود.", status: 200 });
  }),
];
