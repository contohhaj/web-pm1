import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);

    // Kalo user kaga ada (belom login), tendang ke halaman Login!
    if (!user) {
        return <Navigate to="/login" />;
    }

    // Kalo udah login, silakan masuk bosku!
    return children;
};

export default PrivateRoute;