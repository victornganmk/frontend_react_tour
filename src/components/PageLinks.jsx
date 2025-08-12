import React from 'react';
import PageLink from './PageLink';
import { links } from "../data"

function PageLinks({ groupName, itemName }) {
    return (
        <ul className={groupName}>
            {links.map((link) => (
                <PageLink key={link.id} itemName={itemName} {... link} />
            ))}
        </ul>
    );
}

export default PageLinks;