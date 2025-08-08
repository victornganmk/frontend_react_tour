import React from 'react';

const SocialLink = () => {
    return (
        <ul className="icon-list">
            <li className="icon-item">
                <a href="https://www.facebook.com/?locale=zh_HK"><i className="fa-brands fa-facebook"></i></a>
            </li>
            <li className="icon-item">
                <a href="https://x.com/"><i className="fa-brands fa-twitter"></i></a>
            </li>
            <li className="icon-item">
                <a href="https://www.threads.com/?hl=zh-hk"><i className="fa-brands fa-threads"></i></a>
            </li>
        </ul>
    );
}

export default SocialLink;