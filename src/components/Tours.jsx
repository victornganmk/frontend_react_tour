import React from 'react'

const Tours = () => {
    return (
        <section className="tours" id="tours">
            <h2>featured <span className="text-secondary">tours</span></h2>
                <div className="card-container">
                    {/* <!-- card x 4 --> */}
                    <div className="card">
                        <div className="card-image">
                            <img src="./image/tour-1.jpg" alt=""/>
                            <p>August 1st, 2025</p>
                        </div>
                        <div className="card-content">
                            <h3>adventure</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                            <ul>
                                <li><i className="fa-solid fa-map"></i>China</li>
                                <li>6 Days</li>
                                <li>From $2100</li>
                            </ul>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-image">
                            <img src="./image/tour-2.jpg" alt=""/>
                            <p>August 1st, 2025</p>
                        </div>
                        <div className="card-content">
                            <h3>adventure</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                            <ul>
                                <li><i className="fa-solid fa-map"></i>China</li>
                                <li>6 Days</li>
                                <li>From $2100</li>
                            </ul>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-image">
                            <img src="./image/tour-3.jpg" alt=""/>
                            <p>August 1st, 2025</p>
                        </div>
                        <div className="card-content">
                            <h3>adventure</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                            <ul>
                                <li><i className="fa-solid fa-map"></i>China</li>
                                <li>6 Days</li>
                                <li>From $2100</li>
                            </ul>
                        </div>  
                    </div>
                    <div className="card">
                        <div className="card-image">
                            <img src="./image/tour-4.jpg" alt=""/>
                            <p>August 1st, 2025</p>
                        </div>
                        <div className="card-content">
                            <h3>adventure</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                            <ul>
                                <li><i className="fa-solid fa-map"></i>China</li>
                                <li>6 Days</li>
                                <li>From $2100</li>
                            </ul>
                        </div>
                    </div>
                </div>
        </section>
    );
}

export default Tours