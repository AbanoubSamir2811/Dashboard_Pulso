import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { emitGetBlogs } from './Logic/BlogSlice';
import { BlogCard } from './Components/BlogCard';
import { useNavigate } from 'react-router-dom';

function Blogs() {
    const dispatch = useDispatch();
    const blogs = useSelector((state) => state.blog.blogsList);
    const isLoading = useSelector((state) => state.blog.loading);
    const navigate = useNavigate();

    useEffect(()=>{
        dispatch(emitGetBlogs());
    },[]);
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1rem]">
    {blogsList}
  </div>
  )
}

export default Blogs