import React, { useState } from "react";

function TestMSWComponent() {
  const [currentUser, setCurrentUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [message, setMessage] = useState("");

  // --- ثبت نام ---
  const handleRegister = async () => {
    setMessage(""); // پاک کردن پیام قبلی
    const email = `user${Date.now()}@test.com`; // ایمیل منحصر به فرد برای تست
    const password = "testpassword";
    const name = `Test User ${Date.now()}`;

    console.log("Testing register mock...");
    try {
      const response = await fetch("api/fakeServer/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });

      const data = await response.json();
      console.log("Register Mock Response:", data);

      if (response.ok) {
        setMessage("ثبت نام موفق!");
        setCurrentUser(data.user); // کاربر ثبت شده را به عنوان کاربر فعلی نمایش بده
      } else {
        setMessage(`ثبت نام ناموفق: ${data.message}`);
      }
    } catch (error) {
      console.error("Error during register mock test:", error);
      setMessage("خطا در ثبت نام.");
    }
  };

  // --- ورود ---
  const handleLogin = async () => {
    setMessage(""); // پاک کردن پیام قبلی
    // برای تست، از ایمیل و پسوردی استفاده می‌کنیم که در handler تعریف شده
    const email = "admin@test.com";
    const password = "1234";

    console.log("Testing login mock...");
    try {
      const response = await fetch("api/fakeServer/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log("Login Mock Response:", data);

      if (response.ok) {
        setMessage("ورود موفق!");
        setCurrentUser(data.user); // کاربر وارد شده را نمایش بده
      } else {
        setMessage(`ورود ناموفق: ${data.message}`);
        setCurrentUser(null); // اگر ورود ناموفق بود، کاربر فعلی را پاک کن
      }
    } catch (error) {
      console.error("Error during login mock test:", error);
      setMessage("خطا در ورود.");
    }
  };

  // --- گرفتن لیست کاربران ---
  const fetchAllUsers = async () => {
    setMessage(""); // پاک کردن پیام قبلی
    console.log("Fetching all users...");
    try {
      const response = await fetch("api/fakeServer/users");
      const data = await response.json();
      console.log("Users List Response:", data);

      if (response.ok) {
        setAllUsers(data);
      } else {
        setMessage("خطا در دریافت لیست کاربران.");
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      setMessage("خطا در دریافت لیست کاربران.");
    }
  };

  return (
    <div>
      <h2>MSW Login/Register Test</h2>

      <button onClick={handleRegister}>ثبت نام کاربر جدید</button>
      <button onClick={handleLogin}>
        ورود با ادمین (admin@test.com / 1234)
      </button>
      <button onClick={fetchAllUsers}>نمایش لیست کاربران</button>

      {message && (
        <p
          style={{
            color:
              message.includes("ناموفق") || message.includes("خطا")
                ? "red"
                : "green",
          }}
        >
          {message}
        </p>
      )}

      {currentUser && (
        <div>
          <h3>کاربر فعلی:</h3>
          <p>ایمیل: {currentUser.email}</p>
          <p>نام: {currentUser.name}</p>
        </div>
      )}

      {allUsers.length > 0 && (
        <div>
          <h3>لیست همه کاربران ثبت شده:</h3>
          <ul>
            {allUsers.map((user) => (
              <li key={user.id}>
                {user.name} ({user.email})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default TestMSWComponent;
