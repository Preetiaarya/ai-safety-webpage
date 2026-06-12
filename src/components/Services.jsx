function Services() {
    return (
        <section className="section container">
            <div className="section-header">
                <h2>Types of Services</h2>

            </div>

            <div className="services-grid">
                <div className="service-card">
                    <div className="service-circle"></div>

                    <p>
                    Manual and automated evaluations of AI applications
                    </p>
                </div>

                <div className="service-card">
                    <div className="service-circle"></div>

                    <p>
                    Creating datasets, including benchmarks, for safety and socio-cultural evaluations
                    </p>
                </div>

                <div className="service-card">
                    <div className="service-circle"></div>


                    <p>
                    Developing bespoke AI guardrails
                    </p>
                </div>
            </div>
        </section>
    );
}

export default Services;