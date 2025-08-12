import React from 'react'

const PageLink = ({hyperlink, linkName, itemName}) => {
    return (
        <li className={itemName}><a href={hyperlink}>{linkName}</a></li>
    );
}

export default PageLink