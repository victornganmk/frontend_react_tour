import React from 'react'
import Title from "./Title"
import Service from './Service';
import { services } from '../data';

const Services = () => {
    return (
        <section className="services" id="services">
            <Title title="our" subtitle="services" />
            <div className="services-content">
                {services.map((service) => (
                    <Service key={service.id}{... service} />
                ))}
            </div>
        </section>
    );
}

export default Services