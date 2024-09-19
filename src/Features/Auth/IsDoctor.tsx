import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom';
import AuthHelper from './Logic/AuthHelper';

function IsDoctor() {
    const navigate = useNavigate();


    useEffect(() => {
      if (localStorage.getItem("role") != "docor") {
        navigate("/");
      }
    }, [navigate]);
    return <Outlet />;
}

export default IsDoctor