
import React from "react";
import "./ProjectDetails.css";
import "./GameOfThronesProject.css";
import { Link } from 'react-router-dom';

const GameOfThronesProject = () => {

  const githubUrl =
    "https://github.com/RutvaKothari/Character-Recommendation-System";

  const liveUrl =
    "https://character-recommendation-system-rutvakothari.streamlit.app/";

  const implementation = [
    {
      number: "01",
      title: "Collecting and preparing character data",
      description:
        "Started by exploring the Game of Thrones episode script dataset and extracting dialogue associated with individual characters.",
      points: [
        "Loaded the episode script data using Pandas.",
        "Aggregated dialogue spoken by individual characters across episodes.",
        "Calculated the total word count for each character.",
        "Selected the top 100 characters based on dialogue word count for further analysis."
      ]
    },
    {
      number: "02",
      title: "Text representation using Bag-of-Words",
      description:
        "Converted the collected character dialogues into numerical representations using CountVectorizer so that textual information could be processed mathematically.",
      points: [
        "Used CountVectorizer from scikit-learn.",
        "Removed English stop words during vectorization.",
        "Generated numerical representations of character dialogues.",
        "Obtained a feature matrix containing 9,509 features across 100 characters."
      ]
    },
    {
      number: "03",
      title: "Dimensionality reduction using t-SNE",
      description:
        "Applied t-SNE to transform the high-dimensional text representations into a two-dimensional space for exploring relationships between characters.",
      points: [
        "Applied t-SNE with n_components = 2.",
        "Generated two-dimensional coordinates for character representations.",
        "Used the resulting coordinates to explore character relationships.",
        "Stored the resulting X and Y coordinates for the recommendation application."
      ]
    },
    {
      number: "04",
      title: "Similarity-based character recommendation",
      description:
        "Implemented a recommendation mechanism that identifies the closest character to the selected character using distances between their two-dimensional coordinates.",
      points: [
        "Allowed users to select a character from a dropdown.",
        "Retrieved the selected character's t-SNE coordinates.",
        "Calculated Euclidean distances between character coordinates.",
        "Selected the nearest character, excluding the selected character itself."
      ]
    },
    {
      number: "05",
      title: "API integration and application development",
      description:
        "Integrated the Thrones API to retrieve character images and display the selected character alongside the recommended character in a Streamlit application.",
      points: [
        "Integrated the Thrones API to retrieve character information.",
        "Fetched character images using the API image URLs.",
        "Built an interactive interface using Streamlit.",
        "Displayed the selected and recommended characters side by side."
      ]
    }
  ];

  const technologies = [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "CountVectorizer",
    "Bag-of-Words",
    "t-SNE",
    "Euclidean Distance",
    "Streamlit",
    "REST API",
    "Pickle"
  ];

  const learningPoints = [
    "Understanding how textual information can be converted into numerical representations.",
    "Working with high-dimensional text data.",
    "Exploring dimensionality reduction using t-SNE.",
    "Understanding distance-based recommendation techniques.",
    "Integrating external APIs to retrieve character information and images.",
    "Connecting a recommendation pipeline with an interactive Streamlit application."
  ];

  const futureImprovements = [
    "Experiment with TF-IDF as an alternative text representation.",
    "Explore cosine similarity directly on the original text vectors.",
    "Investigate alternative dimensionality reduction techniques.",
    "Compare different similarity and distance metrics.",
    "Explore richer text representations and semantic embeddings.",
    "Improve recommendation quality through further experimentation."
  ];

  return (
    <main className="project-detail-page got-project">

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

      <section className="detail-hero got-hero">

        <div className="detail-kicker">

          <span>02</span>

          <span className="kicker-line"></span>

          NATURAL LANGUAGE PROCESSING · RECOMMENDATION SYSTEM

        </div>

        <h1>
          Game of Thrones
          <br />
          Character <span>Explorer.</span>
        </h1>

        <p className="detail-subtitle">

          An interactive character recommendation system
          that explores textual similarities between
          Game of Thrones characters using natural
          language processing and dimensionality reduction.

        </p>

        <div className="detail-hero-actions">

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-button detail-button-primary"
          >
            GitHub Repository ↗
          </a>

          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-button detail-button-secondary"
          >
            Try Live Application ↗
          </a>

        </div>

        <div className="detail-meta">

          <div>
            <span>PROJECT AREA</span>
            <p>NLP & Recommendation Systems</p>
          </div>

          <div>
            <span>TEXT REPRESENTATION</span>
            <p>Bag-of-Words</p>
          </div>

          <div>
            <span>RECOMMENDATION APPROACH</span>
            <p>Distance-based Matching</p>
          </div>

        </div>

      </section>


      {/* Overview */}

      <section className="detail-section overview-section">

        <div className="detail-section-label">
          <span>01</span>
          PROJECT OVERVIEW
        </div>

        <div className="detail-two-column">

          <h2>
            Finding connections
            <br />
            <span>between characters.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The Game of Thrones Character Recommendation
              System is an NLP-based project that recommends
              a character with a similar dialogue-based
              representation to a character selected
              by the user.
            </p>

            <p>
              I developed the recommendation pipeline
              by collecting character dialogues from
              episode scripts, converting the text into
              numerical features and exploring relationships
              between characters using dimensionality
              reduction.
            </p>

            <p>
              The final application allows users to select
              a character and discover another character
              with the closest representation in the
              generated two-dimensional space.
            </p>

          </div>

        </div>

      </section>


      {/* Problem Statement */}

      <section className="detail-section problem-section">

        <div className="detail-section-label">
          <span>02</span>
          PROJECT OBJECTIVE
        </div>

        <h2>
          Different characters.
          <br />
          <span>Similar conversations?</span>
        </h2>

        <p className="problem-description">

          The objective was to explore whether the dialogue
          associated with different characters could be
          represented numerically and compared to identify
          characters with similar textual patterns.

          The system uses these representations to recommend
          a character based on the selected character's
          proximity in the reduced-dimensional space.

        </p>

      </section>


      {/* Development Workflow */}

      <section className="detail-section got-workflow-section">

        <div className="detail-section-label">
          <span>03</span>
          DEVELOPMENT & IMPLEMENTATION
        </div>

        <h2>
          From dialogue
          <br />
          <span>to recommendations.</span>
        </h2>

        <p className="workflow-intro">

          I developed the project through a sequence
          of data preparation, text vectorization,
          dimensionality reduction and recommendation
          implementation.

        </p>

        <div className="got-workflow-list">

          {implementation.map((step) => (

            <article
              className="got-workflow-card"
              key={step.number}
            >

              <div className="got-workflow-number">
                {step.number}
              </div>

              <div className="got-workflow-content">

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


      {/* Technical Approach */}

      <section className="detail-section got-technical-section">

        <div className="detail-section-label">
          <span>04</span>
          TECHNICAL APPROACH
        </div>

        <h2>
          Understanding
          <br />
          <span>the techniques.</span>
        </h2>

        <div className="got-tech-cards">

          <article className="got-tech-card">

            <span>01 · TEXT VECTORIZATION</span>

            <h3>Bag-of-Words</h3>

            <p>
              Used CountVectorizer with English stop-word
              removal to transform character dialogues
              into numerical feature vectors.
            </p>

          </article>

          <article className="got-tech-card">

            <span>02 · DIMENSIONALITY REDUCTION</span>

            <h3>t-SNE</h3>

            <p>
              Reduced the high-dimensional text
              representations to two dimensions,
              generating X and Y coordinates
              for each character.
            </p>

          </article>

          <article className="got-tech-card">

            <span>03 · RECOMMENDATION</span>

            <h3>Euclidean Distance</h3>

            <p>
              Compared the two-dimensional coordinates
              using Euclidean distance and selected
              the nearest character as the recommendation.
            </p>

          </article>

          <article className="got-tech-card">

            <span>04 · DATA INTEGRATION</span>

            <h3>Thrones API</h3>

            <p>
              Retrieved character images and displayed
              them alongside the selected and recommended
              characters in the application.
            </p>

          </article>

        </div>

      </section>


      {/* Application */}

      <section className="detail-section got-application-section">

        <div className="detail-section-label">
          <span>05</span>
          APPLICATION EXPERIENCE
        </div>

        <div className="detail-two-column">

          <h2>
            Explore your
            <br />
            <span>next character.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The project is deployed as an interactive
              Streamlit application.
            </p>

            <p>
              Users can select a character from the
              available list. The application retrieves
              the corresponding character representation,
              identifies its nearest match and displays
              both characters with their images.
            </p>

            <p>
              The interface connects the recommendation
              logic with external character data to
              create a simple and interactive experience.
            </p>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="got-text-link"
            >
              Explore the live application ↗
            </a>

          </div>

        </div>

      </section>


      {/* Learnings */}

      <section className="detail-section got-learning-section">

        <div className="detail-section-label">
          <span>06</span>
          KEY LEARNINGS
        </div>

        <h2>
          What I
          <br />
          <span>learned.</span>
        </h2>

        <div className="got-learning-list">

          {learningPoints.map((point, index) => (

            <div className="got-learning-item" key={index}>

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{point}</p>

            </div>

          ))}

        </div>

      </section>


      {/* Future Scope */}

      <section className="detail-section got-future-section">

        <div className="detail-section-label">
          <span>07</span>
          FUTURE IMPROVEMENTS
        </div>

        <h2>
          Exploring better
          <br />
          <span>recommendations.</span>
        </h2>

        <p className="workflow-intro">

          There are several approaches I would like
          to experiment with to further improve
          the recommendation process.

        </p>

        <div className="got-future-list">

          {futureImprovements.map((item, index) => (

            <div className="got-future-item" key={index}>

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
          <span>08</span>
          TECHNOLOGIES & TOOLS
        </div>

        <h2>
          Tools behind
          <br />
          <span>the implementation.</span>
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

      <footer className="detail-footer got-footer">

        <div>

          <span className="footer-kicker">
            EXPLORE THE PROJECT
          </span>

          <h2>
            Discover your
            <br />
            <span>next character.</span>
          </h2>

          <div className="detail-hero-actions">

            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-button detail-button-primary"
            >
              GitHub Repository ↗
            </a>

            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-button detail-button-secondary"
            >
              Try Live Application ↗
            </a>

          </div>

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

export default GameOfThronesProject;