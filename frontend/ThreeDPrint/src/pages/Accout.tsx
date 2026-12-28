import React, { useEffect } from 'react';

export function Account() {

    const [userData, setUserData] = React.useState<{ name: string; email: string;  } | null>(null);

    useEffect(() => {
        // await getUserData();

        setUserData({
            name: 'John Doe',
            email: 'john.doe@example.com'
        });
    }, []);

    return (
        <div>
        <h1>Account</h1>
        <p>This is the account page.</p>
        <input className="search" type="text" placeholder="Name" value={userData?.name || ''} readOnly />
        <input className="search" type="email" placeholder="Email" value={userData?.email || ''} readOnly />
        <button className="cta">Update</button>
        <button className="cta">Delete Account</button>
        </div>
    );
}