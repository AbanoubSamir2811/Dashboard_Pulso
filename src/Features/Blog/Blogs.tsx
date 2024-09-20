// import React, { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux';
// import { emitGetBlogs } from './Logic/BlogSlice';
// import { BlogCard } from './Components/BlogCard';
// import { useNavigate } from 'react-router-dom';

// function Blogs() {
//     const dispatch = useDispatch();
//     const blogs = useSelector((state) => state.blog.blogsList);
//     const isLoading = useSelector((state) => state.blog.loading);
//     const navigate = useNavigate();

//     useEffect(()=>{
//         dispatch(emitGetBlogs());
//     },[]);
//     const blogsList = blogs.map((blog) => (
//         <BlogCard
//           onClick={() => {
//             navigate("/update", { state: blog });
//           }}
//           title={blog.title}
//           content={blog.content}
//           image={blog.imageUrl}
//         />
//       ));
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem]">
//     {blogsList}
//   </div>
//   )
// }

// export default Blogs

import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { emitGetBlogs } from './Logic/BlogSlice';
import { BlogCard } from './Components/BlogCard';
import { useNavigate } from 'react-router-dom';


function Blogs() {
    const dispatch = useDispatch();
    const blogs = useSelector((state) => state.blog.blogsList);
    const isLoading = useSelector((state) => state.blog.loading);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(emitGetBlogs());
        console.log(blogs)
    }, []);

    const blogsList = blogs.map((blog) => (
        <BlogCard
          onClick={() => {
            navigate("/update", { state: blog });
          }}
          title={blog.title}
          content={blog.content}
          image={blog.imageUrl}
        />
    ));

    return (
        <div className="w-[80%] mx-auto my-8">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Blogs</h1>
                <button
                    onClick={() => navigate("/create")} 
                    className="bg-[#06B6D4] text-white px-5 py-[9px] rounded-[30px]"
                    
                >
                    Add Blog
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-[1rem] mb-8">
                {blogsList}
            </div>

        </div>
    )
}

export default Blogs;