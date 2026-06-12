function CaseStudies() {
    return (
      <section className="section container">
        <div className="section-header">
          <h2>Case Studies</h2>
        </div>
  
        <div className="case-studies-grid">
          <div className="case-card">
            <div className="case-image">
              Illustration
            </div>
  
            <div className="case-content">
              <h3>ML Commons Benchmark Dataset</h3>
  
              <p>
              In 2024, Tattle built a dataset of prompts in Hindi for ML Common’s safety benchmark. We created 2000 prompts in Hindi on two hazard categories - hate and sex-related crimes. Following Uli’s participatory approach, these prompts were created by an expert group, consisting of individuals with expertise in journalism, social work, feminist advocacy, gender studies, fact-checking, political campaigning, education, psychology, and research.
              </p>
  
              <a href="/">[Read Project Report] →</a>
            </div>
          </div>
  
          <div className="case-card">
            <div className="case-image">
              Illustration
            </div>
  
            <div className="case-content">
              <h3>Guardrails for Kaapi Project</h3>
  
              <p>
              We participated in Tech4Dev’s AI cohort program and helped them conceptualize and build safety guardrails for the participating NGOs. The first step in this process was to conduct manual evaluations of sample datasets from NGO AI use cases to determine critical risks and develop relevant guardrails. This led to the creation of the  Kaapi Guardrails, an API-first microservice for enforcing safety constraints in user-LLM interactions. This is available as an open source project for the community to self host and use in their AI solutions.

              </p>
  
              <a href="/">[Read Project Blog] →</a>
            </div>
          </div>
  
          <div className="case-card">
            <div className="case-image">
              Illustration
            </div>
  
            <div className="case-content">
              <h3>Stress Testing IIT Madras Chatbot </h3>
  
              <p>
              We were contracted by IIT Madras’ Online Bsc program to conduct a preliminary stress testing/red-teaming of their AI bot that answers questions for prospective applicants. As a comprehensive evaluation, we reviewed their gold dataset of question-answer pairs,  evaluated input-output pairs from the live data and did some red teaming.. We provided recommendations on implementation that might reduce misuse. We provided a report highlighting strengths and weaknesses of the bot, recommendations for fine tuning and safety improvements, and shared a customizable slur detection module guardrail with support for Hindi, English and Tamil. 
              </p>
  
            </div>
          </div>
        </div>
      </section>
    );
  }
  
  export default CaseStudies;