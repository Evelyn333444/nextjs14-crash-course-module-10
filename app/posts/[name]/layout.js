import React from 'react';

 function RootLayout({ children }) {
    return (
        <div>
            <h1 className="text-4xl font-bold text-center">Posts Layout</h1>
            {children}</div>
    );
}

export default RootLayout