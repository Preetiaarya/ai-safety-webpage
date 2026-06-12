function Methodology() {
    return (
      <section className="section container">
        <div className="section-header">
          <h2>Methodology</h2>
        </div>
  
        <div className="methodology-wrapper">
          <div className="method-line"></div>
  
          <div className="method-card">
            <div className="method-icon"></div>
  
            <h3>Manual Evaluation</h3>

            <p>
            Tattle has developed a four-step process for conducting human evaluations of LLM systems. This is an iterative research process that involves conducting repeated sequences of the following four steps on each dataset:            </p>
  
            <ul className="method-list">
            <li>Sampling data from human to LLM chats/interactions.</li>
            <li>Annotating sampled data by paying attention to unique characteristics of each use case. </li>
            <li>Expanding Sample through targeted keyword searches.</li>
            <li>Analysing annotations to identify categories of risks and errors emerging from the AI tool and prioritize safety issues. </li>
          </ul>

          <span className="method-note">
          For a detailed guide to our evaluation methodology you can read our Guide for Manual Evals. 

          </span>

          </div>
  
          <div className="method-card">
            <div className="method-icon"></div>
  
            <h3>Technology Development</h3>
  
            <p>
            Tattle has been working on building open source datasets and software to tackle India specific challenges to online harms. Through our work on Feluda and Uli, we have built expertise in building solutions that operate on multimodal and multilingual data and are suited for the Indian context. We bring these learnings and experience to AI safety. Following our manual evaluation methodology, we co-create solutions in close collaboration with our partners.
            </p>
          </div>
        </div>
      </section>
    );
  }
  
  export default Methodology;