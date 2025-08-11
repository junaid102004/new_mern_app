import React, { useEffect } from 'react';

const FacebookLoginComponent = () => {
    useEffect(() => {
        window.fbAsyncInit = function () {
            window.FB.init({
                appId: process.env.REACT_APP_FACEBOOK_APP_ID, // Replace with your app's ID
                cookie: true,
                xfbml: true,
                version: 'v16.0', // Ensure this is a valid Facebook API version
            });
        };
        
    }, []);

    const handleFacebookLogin = () => {
        window.FB.login(
            function (response) {
                if (response.authResponse) {
                    console.log('Welcome! Fetching your information...');
                    window.FB.api('/me', { fields: 'name,email,picture' }, function (user) {
                        console.log('Good to see you, ', user);
                        // Send the response to your server if needed
                        fetch('/auth/facebook', {
                            method: 'POST',
                            body: JSON.stringify({ token: response.authResponse.accessToken }),
                            headers: { 'Content-Type': 'application/json' },
                        })
                            .then((res) => res.json())
                            .then((data) => console.log('User authenticated', data))
                            .catch((err) => console.error('Error:', err));
                    });
                } else {
                    console.log('User cancelled login or did not fully authorize.');
                }
            },
            { scope: 'public_profile,email' } // Permissions requested
        );
    };

    return (
        <div className="flex justify-center">
            <button onClick={handleFacebookLogin} className="facebook-btn">
                Login with Facebook
            </button>
        </div>
    );
};

export default FacebookLoginComponent;
