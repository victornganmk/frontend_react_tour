import React from 'react';
import { sociallinks } from '../data';

const SocialLink = () => {
    return (
        <ul className="icon-list">
            {sociallinks.map((link) => (
                <li className="icon-item" key={link.id}>
                    <a href={link.hyperlink}>
                        <i className={link.icon}></i>
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default SocialLink;