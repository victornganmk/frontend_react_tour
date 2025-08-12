import tour1 from "./image/tour-1.jpg";
import tour2 from "./image/tour-2.jpg";
import tour3 from "./image/tour-3.jpg";
import tour4 from "./image/tour-4.jpg";

export const tours = [  
    {   
        id : 1,
        image : tour1,
        date : "Aug 11th, 2025",
        title : "Beijing adventure",
        info : "lorem10Lorem ipsum dolor sit amet.",
        location : "China",
        duration : 4,
        cost : 2100,
    },
    {   
        id : 2,
        image : tour2,
        date : "Oct 18th, 2025",
        title : "Kyoto adventure",
        info : "lorem10Lorem ipsum dolor sit amet.",
        location : "Japan",
        duration : 6,
        cost : 7000,
    },
    {   
        id : 3,
        image : tour3,
        date : "Sep 3rd, 2025",
        title : "Venice adventure",
        info : "lorem10Lorem ipsum dolor sit amet.",
        location : "Italy",
        duration : 7,
        cost : 9000,
    },
    {   
        id : 4,
        image : tour4,
        date : "Nov 20th, 2025",
        title : "Paris adventure",
        info : "lorem10Lorem ipsum dolor sit amet.",
        location : "France",
        duration : 10,
        cost : 15000,
    },
]

export const links = [
    {
        id : 1,
        hyperlink : "index.html",
        linkName : "Home",
    },
        {
        id : 2,
        hyperlink : "#about",
        linkName : "About",
    },
        {
        id : 3,
        hyperlink : "#services",
        linkName : "Services",
    },
        {
        id : 4,
        hyperlink : "#tours",
        linkName : "Tours",
    },
]

export const sociallinks = [
    {
        id : 1,
        hyperlink : "https://www.facebook.com/?locale=zh_HK",
        icon : "fa-brands fa-facebook",
    },
    {
        id : 2,
        hyperlink : "https://x.com/",
        icon : "fa-brands fa-twitter",
    },
    {
        id : 3,
        hyperlink : "https://www.threads.com/?hl=zh-hk",
        icon : "fa-brands fa-threads",
    },
]

export const services = [
    {
        id : 1,
        icon : "fa-solid fa-wallet",
        title : "saving money",
        info : "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    },
        {
        id : 2,
        icon : "fa-solid fa-tree",
        title : "endless hiking",
        info : "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    },
        {
        id : 3,
        icon : "fa-solid fa-socks",
        title : "amazing comfort",
        info : "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    },
]