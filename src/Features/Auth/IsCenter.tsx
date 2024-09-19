import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import AuthHelper from './Logic/AuthHelper';

function IsCenter() {
    const navigate = useNavigate();


    useEffect(() => {
      if (localStorage.getItem("role") != "center") {
        navigate("/");
      }
    }, [navigate]);
    return <Outlet />;
}

export default IsCenter