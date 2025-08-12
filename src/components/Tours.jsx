import React from 'react'
import { tours } from "../data"
import Tour from "./Tour"
import Title from "./Title"

const Tours = () => {
    return (
        <section className="tours" id="tours">
            <Title title="featured" subtitle="tours" />
                <div className="card-container">
                    {tours.map((tour) => (
                        <Tour key={tour.id} {... tour} />
                        // line 11 is short-hand of <Tour key={tour.id} image={tour.image} date={tour.date} title={tour.title} info={tour.info} location={tour.location} duration={tour.duration} cost={tour.cost} />
                        ))}
                </div>
        </section>
    );
}

export default Tours