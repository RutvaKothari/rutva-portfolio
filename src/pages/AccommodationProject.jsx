
import React from "react";
import "./ProjectDetails.css";
import "./AccommodationProject.css";
import smartStayWorkflow from "../assets/smartstay-workflow.png";
import { Link } from 'react-router-dom';

const AccommodationProject = () => {

  const workflowSteps = [
    {
      number: "01",
      title: "User Form Submission",
      description:
        "The process begins when a user submits their housing requirements through a Google Form.",
      points: [
        "Collects the user's email address.",
        "Captures preferred city and locality.",
        "Collects the user's accommodation budget.",
        "Records property type preferences such as PG, hostel or flat.",
        "Captures food, AC, gender and safety preferences."
      ]
    },
    {
      number: "02",
      title: "Data Collection from Google Sheets",
      description:
        "The submitted requirements are stored in Google Sheets, while the workflow retrieves available PG and housing listings from the connected property database.",
      points: [
        "Uses Google Sheets as the accommodation data source.",
        "Retrieves available property records through n8n.",
        "Collects relevant listing information for further processing."
      ]
    },
    {
      number: "03",
      title: "Data Processing and Aggregation",
      description:
        "The retrieved property records are processed and aggregated before being passed to the AI agent.",
      points: [
        "Uses the n8n Aggregate node.",
        "Combines the retrieved property records.",
        "Prepares the available property information for AI analysis."
      ]
    },
    {
      number: "04",
      title: "AI Agent Processing",
      description:
        "An OpenAI-powered AI agent analyses the user's requirements against the available accommodation database to identify the most suitable property.",
      points: [
        "Receives the user's submitted requirements.",
        "Analyses location and locality preferences.",
        "Considers the user's budget and property type.",
        "Evaluates food, AC, gender and safety preferences.",
        "Identifies the best-matching accommodation option."
      ]
    },
    {
      number: "05",
      title: "Personalised Email Generation",
      description:
        "The AI agent prepares a personalised email explaining the recommended property and why it matches the user's requirements.",
      points: [
        "Generates a friendly and professional email.",
        "Includes the property type and exact price.",
        "Provides the full property address.",
        "Explains why the selected property is suitable."
      ]
    },
    {
      number: "06",
      title: "Automated Email Delivery",
      description:
        "The final recommendation is delivered directly to the user's registered email address through the Gmail integration.",
      points: [
        "Uses the Gmail node in n8n.",
        "Sends the generated recommendation to the user.",
        "Provides a personalised accommodation suggestion without requiring manual email preparation."
      ]
    }
  ];

  const technologies = [
    "n8n",
    "Agentic AI",
    "OpenAI",
    "AI Agents",
    "Google Forms",
    "Google Sheets",
    "Gmail Integration",
    "Workflow Automation",
    "Prompt Engineering"
  ];

  const learnings = [
    "Designing multi-step automation workflows using n8n.",
    "Connecting Google Forms and Google Sheets with automation workflows.",
    "Using AI agents to interpret user requirements.",
    "Designing prompts for structured property analysis and personalised responses.",
    "Integrating OpenAI models into an automated workflow.",
    "Connecting AI processing with Gmail for automated communication."
  ];

  const futureImprovements = [
    "Develop a more structured accommodation database with additional property listings.",
    "Introduce a more systematic property scoring and ranking mechanism.",
    "Explore location-based filtering and more advanced preference matching.",
    "Add a user-facing interface for browsing and comparing recommendations.",
    "Explore additional verification and availability-checking mechanisms for property listings.",
    "Improve the recommendation workflow with more extensive testing and evaluation."
  ];

  return (
    <main className="project-detail-page accommodation-project">

      {/* Navigation */}

      <nav className="detail-nav">

        <Link to="/" className="detail-logo">
          RK<span>.</span>
        </Link>

        <Link to="/#projects" className="back-link">
          ← Back to selected work
        </Link>

      </nav>


      {/* Hero Section */}

      <section className="detail-hero accommodation-hero">

        <div className="detail-kicker">

          <span>03</span>

          <span className="kicker-line"></span>

          AGENTIC AI · INTELLIGENT AUTOMATION

        </div>

        <h1>
          SmartStay:
          <br />
          AI-Powered <span>Housing.</span>
        </h1>

        <p className="detail-subtitle">

          An AI-powered housing recommendation workflow
          designed to simplify accommodation discovery
          through intelligent preference matching,
          automated data processing and personalised
          email recommendations.

        </p>

        <div className="accommodation-hero-note">
          <span>PROJECT FOCUS</span>
          <p>
            Turning housing preferences into personalised
            accommodation recommendations.
          </p>
        </div>

      </section>


      {/* Project Overview */}

      <section className="detail-section overview-section">

        <div className="detail-section-label">
          <span>01</span>
          PROJECT OVERVIEW
        </div>

        <div className="detail-two-column">

          <h2>
            Finding a place
            <br />
            <span>to call home.</span>
          </h2>

          <div className="detail-copy">

            <p>
              SmartStay is an AI-powered housing
              recommendation system designed to simplify
              the process of finding suitable PGs,
              hostels and flats.
            </p>

            <p>
              The project addresses the difficulty of
              finding safe, relevant and budget-friendly
              accommodation among numerous available
              options without personalised assistance.
            </p>

            <p>
              I developed an n8n-powered automation
              workflow that collects user preferences,
              retrieves accommodation information from
              Google Sheets and uses an OpenAI-powered
              AI agent to identify a suitable match.
            </p>

            <p>
              The final recommendation, along with
              property details and an explanation of
              its suitability, is automatically delivered
              to the user through email.
            </p>

          </div>

        </div>

      </section>


      {/* Problem and Solution */}

      <section className="detail-section accommodation-problem">

        <div className="detail-section-label">
          <span>02</span>
          PROBLEM & SOLUTION
        </div>

        <h2>
          From scattered options
          <br />
          <span>to smarter matching.</span>
        </h2>

        <div className="accommodation-problem-grid">

          <article>

            <span>THE PROBLEM</span>

            <h3>Finding suitable housing is challenging.</h3>

            <ul>
              <li>Difficulty finding safe and relevant accommodation.</li>
              <li>Too many housing options without personalised filtering.</li>
              <li>Matching accommodation with individual budgets and preferences.</li>
            </ul>

          </article>

          <article>

            <span>THE SOLUTION</span>

            <h3>AI-powered personalised recommendations.</h3>

            <ul>
              <li>Collects individual housing requirements.</li>
              <li>Analyses available accommodation information.</li>
              <li>Identifies suitable options based on user preferences.</li>
              <li>Delivers recommendations directly through email.</li>
            </ul>

          </article>

        </div>

      </section>


      {/* Workflow Diagram */}

      <section className="detail-section accommodation-diagram-section">

        <div className="detail-section-label">
          <span>03</span>
          SYSTEM WORKFLOW
        </div>

        <h2>
          How SmartStay
          <br />
          <span>works.</span>
        </h2>

        <p className="workflow-intro">

          The complete workflow connects user input,
          Google Sheets, data aggregation, an AI agent
          and Gmail to automate the accommodation
          recommendation process.

        </p>

        <figure className="accommodation-workflow-figure">

          <img
            src={smartStayWorkflow}
            alt="SmartStay AI-powered housing recommendation workflow showing user form submission, Google Sheets data collection, n8n AI agent processing and personalised Gmail delivery"
          />

          <figcaption>
            SmartStay — End-to-end n8n automation workflow
          </figcaption>

        </figure>

      </section>


      {/* Detailed Implementation */}

      <section className="detail-section accommodation-implementation">

        <div className="detail-section-label">
          <span>04</span>
          IMPLEMENTATION PROCESS
        </div>

        <h2>
          Building the
          <br />
          <span>automation pipeline.</span>
        </h2>

        <p className="workflow-intro">

          Each stage of the workflow is connected
          through n8n, allowing the complete process
          to run automatically after a form submission.

        </p>

        <div className="accommodation-step-list">

          {workflowSteps.map((step) => (

            <article
              className="accommodation-step"
              key={step.number}
            >

              <div className="accommodation-step-number">
                {step.number}
              </div>

              <div className="accommodation-step-content">

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <ul>
                  {step.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* AI Agent */}

      <section className="detail-section accommodation-ai-section">

        <div className="detail-section-label">
          <span>05</span>
          AI AGENT & PROMPT DESIGN
        </div>

        <div className="detail-two-column">

          <h2>
            Giving the
            <br />
            <span>workflow intelligence.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The OpenAI-powered AI agent is responsible
              for interpreting the user's accommodation
              requirements and analysing the available
              property information.
            </p>

            <p>
              I designed a prompt that provides the agent
              with the user's preferences and the available
              property database. The agent is instructed
              to identify the best-matching property and
              generate a professional email explaining
              the recommendation.
            </p>

            <p>
              The generated response includes the property
              type, exact price, full address and a short
              explanation of why the property fits the
              user's requirements.
            </p>

            <p>
              This connects natural-language understanding
              with structured property information to
              create a personalised recommendation.
            </p>

          </div>

        </div>

      </section>


      {/* Final Output */}

      <section className="detail-section accommodation-output-section">

        <div className="detail-section-label">
          <span>06</span>
          FINAL OUTPUT
        </div>

        <h2>
          A recommendation,
          <br />
          <span>delivered to your inbox.</span>
        </h2>

        <p className="workflow-intro">

          Once the AI agent identifies a suitable
          accommodation option, it generates an
          explanatory email and sends it directly
          to the user's registered email address.

        </p>

        <div className="accommodation-output-card">

          <div className="output-card-label">
            SMARTSTAY · EMAIL RECOMMENDATION
          </div>

          <h3>Your SmartStay Match is here.</h3>

          <p>
            The generated email contains the recommended
            property type, price, full address and
            a personalised explanation of why the
            property matches the user's requirements.
          </p>

          <div className="output-example">

            <span>RECOMMENDATION CONTENT</span>

            <p>Property Type: PG</p>

            <p>Price: ₹8,000</p>

            <p>
              Location: Ahmedabad, Gujarat
            </p>

            <div className="output-example-divider"></div>

            <p>
              A personalised explanation describing
              the suitability of the recommended
              accommodation.
            </p>

          </div>

          <span className="output-note">
            Illustrative structure based on the email
            shown in the project presentation.
          </span>

        </div>

      </section>


      {/* Key Learnings */}

      <section className="detail-section accommodation-learning">

        <div className="detail-section-label">
          <span>07</span>
          KEY LEARNINGS
        </div>

        <h2>
          What I
          <br />
          <span>learned.</span>
        </h2>

        <div className="accommodation-learning-list">

          {learnings.map((item, index) => (

            <div className="accommodation-learning-item" key={index}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{item}</p>

            </div>

          ))}

        </div>

      </section>


      {/* Future Scope */}

      <section className="detail-section accommodation-future">

        <div className="detail-section-label">
          <span>08</span>
          FUTURE IMPROVEMENTS
        </div>

        <h2>
          Where SmartStay
          <br />
          <span>can grow next.</span>
        </h2>

        <p className="workflow-intro">

          Some opportunities I would like to explore
          in future iterations of this project include:

        </p>

        <div className="accommodation-future-list">

          {futureImprovements.map((item, index) => (

            <div className="accommodation-future-item" key={index}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{item}</p>

            </div>

          ))}

        </div>

      </section>


      {/* Technologies */}

      <section className="detail-section technology-section">

        <div className="detail-section-label">
          <span>09</span>
          TECHNOLOGIES & TOOLS
        </div>

        <h2>
          Tools behind
          <br />
          <span>SmartStay.</span>
        </h2>

        <div className="detail-tech-list">

          {technologies.map((technology) => (
            <span key={technology}>
              {technology}
            </span>
          ))}

        </div>

      </section>


      {/* Footer */}

      <footer className="detail-footer accommodation-footer">

        <div>

          <span className="footer-kicker">
            SMARTSTAY
          </span>

          <h2>
            Finding your
            <br />
            <span>perfect home, powered by AI.</span>
          </h2>

        </div>

        <Link
          to="/#projects"
          className="footer-back-link"
        >
          Back to all projects ↗
        </Link>

        <div className="detail-footer-bottom">

          <span>RK.</span>

          <span>© 2026 Rutva Kothari</span>

        </div>

      </footer>

    </main>
  );
};

export default AccommodationProject;