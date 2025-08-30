import React from 'react'
import Title from './Title'
import { tours } from '../utilities/constants'
import Article from './Article'

const Tours = () => {
    return (
        <section className="section" id="tours">
            <div className="section-title">
                <Title first='featured' second='tours' />

            </div>

            <div className="section-center featured-center">
                {
                    tours.map((tour) => {
                        return <Article id={tour.id} image={tour.image} date={tour.date} title={tour.title} info={tour.info} location={tour.location} duration={tour.duration} cost={tour.cost}/>
                    })
                }
            </div>
        </section>
    )
}

export default Tours