// import Header from "./Header/header";
// import "./App.css";
// import CategoryList from "./CategoryList/categoryList";
// import { useEffect, useMemo, useState } from "react";
// import Loading from "./Loading/loading";
// import FastFoodList from "./FastFoodList/fastFoodList";
// import SearchBar from "./SearchBar/searchbar";
// import notFound from "./assets/images/404.png";
// import useAxios from "./Hooks/useAxios";
// import { useSearchParams } from "react-router";

// function App() {
//   const [searchParams, setSearchParams] = useSearchParams();
//   const [search, setSearch] = useState(searchParams.get("name_like") || "");
//   const [categoryId, setCategoryId] = useState(
//     searchParams.get("categoryId") || null,
//   );

//   // تغییر و مقدار دادن به url
//   useEffect(() => {
//     const params = {};
//     if (search) params.name_like = search;
//     if (categoryId) params.categoryId = categoryId;
//     console.log("🚀 ~  params:", params);

//     setSearchParams(params);
//   }, [search, categoryId, setSearchParams]);

//   const url = useMemo(() => {
//     const params = new URLSearchParams();

//     if (search) params.append("name_like", search);
//     if (categoryId) params.append("categoryId", categoryId);

//     const query = params.toString();
//     return `/Foods${query ? `?${query}` : ""}`;
//   }, [search, categoryId]);
//   console.log("🚀 ~  url:", url);

//   const [fastFoodItems, , loading] = useAxios({
//     url,
//   });

//   const searchItems = (value) => {
//     setSearch(value);
//   };

//   const filterItem = (categoryId) => {
//     setCategoryId(categoryId);
//   };

//   const renderContent = () => {
//     if (loading) {
//       return <Loading theme="dark" />;
//     }
//     if (fastFoodItems.length === 0) {
//       return (
//         <>
//           <div className="alert alert-warning text-center ">
//             برای کلیدواژه فوق هیچ آیتمی یاف نشد
//           </div>
//           <img
//             src={notFound}
//             alt="Not-Found"
//             className="mx-auto mt-5 d-block fade-in-horiz"
//           />
//         </>
//       );
//     }
//     return <FastFoodList fastFoodItems={fastFoodItems} />;
//   };

//   // skelete loading
//   import { useState, useEffect } from "react";
// import Skeleton from "react-loading-skeleton";
// import "react-loading-skeleton/dist/skeleton.css";
// import "./DataFetcher.css";

//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
//         await new Promise((resolve) => setTimeout(resolve, 6000));

//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//           throw new Error(`خطا در دریافت داده‌ها: ${response.status}`);
//         }

//         const result = await response.json();
//         setData(result);
//         setError(null);
//       } catch (err) {
//         setError(err.message);
//         setData(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="data-container">
//         <h2 className="data-title">لیست کاربران</h2>
//         <div className="skeleton-container">
//           {[...Array(5)].map((_, index) => (
//             <div key={index} className="skeleton-card">
//               <Skeleton height={30} width={200} />
//               <Skeleton height={20} width={150} />
//               <Skeleton height={15} width={100} count={2} />
//             </div>
//           ))}
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="data-container error">
//         <h2 className="data-title">خطا در دریافت داده‌ها</h2>
//         <p className="error-message">{error}</p>
//       </div>
//     );
//   }

//   return (
//     <div className="data-container">
//       <h2 className="data-title">لیست کاربران</h2>
//       <div className="user-list">
//         {data.map((user) => (
//           <div key={user.id} className="user-card">
//             <h3 className="user-name">{user.name}</h3>
//             <p className="user-email">{user.email}</p>
//             <p className="user-phone">{user.phone}</p>
//             <p className="user-website">{user.website}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

//   return (
//     <div className="wrapper bg-faded-dark">
//       <Header />
//       <CategoryList filterItem={filterItem}>
//         <SearchBar searchItems={searchItems} />
//       </CategoryList>
//       <div className="container mt-4">{renderContent()}</div>
//     </div>
//   );
// }

// export default App;
