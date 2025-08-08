import React from 'react'

const Services = () => {
    return (
        <section className="services" id="services">
            <h2>our <span className="text-secondary">services</span></h2>
            <div className="services-content">
                <div className="services-item">
                    <i className="fa-solid fa-wallet"></i>
                    <h3>saving money</h3>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
                </div>
                <div className="services-item">
                    <i className="fa-solid fa-tree"></i>
                    <h3>endless hiking</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
                <div className="services-item">
                    <i className="fa-solid fa-socks"></i>
                    <h3>amazing comfort</h3>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                </div>
            </div>
        </section>
    );
}

export default Services