
import React from "react";
import "./ProjectDetails.css";
import { Link } from 'react-router-dom';

const QuoraProject = () => {

  const versions = [
    {
      number: "01",
      title: "Building the baseline model",
      label: "INITIAL IMPLEMENTATION",
      description:
        "The first version focused on building a working classification pipeline using Bag-of-Words text vectorization and two machine learning algorithms.",
      details: [
        "Used approximately 30,000 records from the available dataset.",
        "Applied Bag-of-Words with max_features = 3000.",
        "Implemented Random Forest and XGBoost classifiers.",
        "Did not initially include detailed EDA or additional preprocessing."
      ],
      accuracy: "73–74%"
    },
    {
      number: "02",
      title: "Introducing data exploration",
      label: "SECOND ITERATION",
      description:
        "The second version focused on understanding the dataset and improving the feature representation through initial preprocessing, EDA and custom feature engineering.",
      details: [
        "Introduced text preprocessing.",
        "Performed exploratory data analysis.",
        "Developed approximately 7 custom features.",
        "Re-evaluated Random Forest and XGBoost."
      ],
      accuracy: "~75%"
    },
    {
      number: "03",
      title: "Enhancing the NLP pipeline",
      label: "THIRD ITERATION",
      description:
        "The third version introduced more extensive feature engineering and data exploration, creating a richer representation of question pairs for classification.",
      details: [
        "Expanded feature engineering to approximately 23 custom features.",
        "Performed more detailed EDA and pattern analysis.",
        "Explored t-SNE and interactive Plotly visualisations.",
        "Compared Random Forest and XGBoost again."
      ],
      accuracy: "79–80%"
    }
  ];

  const technologies = [
    "Python",
    "Natural Language Processing",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Plotly",
    "Bag-of-Words",
    "Feature Engineering",
    "Random Forest",
    "XGBoost",
    "Streamlit"
  ];

  const futureImprovements = [
    "Experiment with larger portions of the available dataset.",
    "Implement batch-wise data loading using generators.",
    "Explore TF-IDF and Word2Vec text representations.",
    "Experiment with additional machine learning algorithms.",
    "Explore deep learning approaches for question-pair classification.",
    "Investigate pretrained transformer models and fine-tuning.",
    "Improve model evaluation using multiple performance metrics."
  ];

  return (
    <main className="project-detail-page">

      {/* Navigation */}

      <nav className="detail-nav">

        <Link to="/" className="detail-logo">
          RK<span>.</span>
        </Link>

        <Link to="/#projects" className="back-link">
          ← Back to selected work
        </Link>

      </nav>


      {/* Hero */}

      <section className="detail-hero">

        <div className="detail-kicker">
          <span>01</span>
          <span className="kicker-line"></span>
          NATURAL LANGUAGE PROCESSING · MACHINE LEARNING
        </div>

        <h1>
          Quora Duplicate
          <br />
          Question <span>Detection.</span>
        </h1>

        <p className="detail-subtitle">
          An end-to-end NLP and machine learning project
          developed to identify semantically duplicate
          questions through text processing, feature
          engineering and classification.
        </p>

        {/* Project Links */}

        <div className="detail-hero-actions">

          <a
            href="https://github.com/RutvaKothari/Duplicate_Question_Pair"
            target="_blank"
            rel="noopener noreferrer"
            className="detail-button detail-button-primary"
          >
            View GitHub Repository ↗
          </a>

          <a
            href="https://duplicatequestionpair-rutvahkothari.streamlit.app/"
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
            <p>Natural Language Processing</p>
          </div>

          <div>
            <span>APPROACH</span>
            <p>Supervised Machine Learning</p>
          </div>

          <div>
            <span>FINAL MODEL</span>
            <p>Random Forest Classifier</p>
          </div>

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
            Understanding
            <br />
            <span>similarity in language.</span>
          </h2>

          <div className="detail-copy">

            <p>
              Quora Duplicate Question Detection is an
              NLP and machine learning project focused
              on identifying whether two questions express
              the same meaning, even when their wording
              and sentence structure differ.
            </p>

            <p>
              I independently developed the project through
              multiple iterations, starting with a basic
              Bag-of-Words model and gradually introducing
              data preprocessing, exploratory analysis
              and custom feature engineering.
            </p>

            <p>
              The final implementation compares Random
              Forest and XGBoost classifiers and uses
              confusion matrix analysis to guide the
              selection of the final model.
            </p>

          </div>

        </div>

      </section>


      {/* Problem Statement */}

      <section className="detail-section problem-section">

        <div className="detail-section-label">
          <span>02</span>
          PROBLEM STATEMENT
        </div>

        <h2>
          Different words.
          <br />
          <span>Same question?</span>
        </h2>

        <p className="problem-description">
          Two questions can communicate the same intent
          while using different words and sentence
          structures. The objective is to identify these
          semantically similar question pairs and
          classify whether they are duplicates.
        </p>

        <div className="question-comparison">

          <div className="question-box">
            <span>QUESTION 01</span>
            <p>
              How can I improve my programming skills?
            </p>
          </div>

          <div className="similarity-symbol">≈</div>

          <div className="question-box">
            <span>QUESTION 02</span>
            <p>
              What are the best ways to become better at coding?
            </p>
          </div>

        </div>

        <p className="comparison-note">
          Illustrative example of two questions expressing
          a similar intent.
        </p>

      </section>


      {/* Development Journey */}

      <section className="detail-section journey-section">

        <div className="detail-section-label">
          <span>03</span>
          DEVELOPMENT JOURNEY
        </div>

        <h2>
          Improving through
          <br />
          <span>experimentation.</span>
        </h2>

        <p className="workflow-intro">
          I developed this project through three
          iterations. Each version introduced new
          experiments and improvements based on
          observations from the previous implementation.
        </p>

        <div className="version-list">

          {versions.map((version) => (

            <article
              className="version-card"
              key={version.number}
            >

              <div className="version-heading">

                <span>
                  VERSION {version.number}
                </span>

                <span>
                  {version.label}
                </span>

              </div>

              <h3>{version.title}</h3>

              <p>{version.description}</p>

              <ul>
                {version.details.map((detail, index) => (
                  <li key={index}>{detail}</li>
                ))}
              </ul>

              <div className="version-result">

                <strong>{version.accuracy}</strong>

                <span>
                  Approximate accuracy
                </span>

              </div>

            </article>

          ))}

        </div>

        <p className="model-note">
          Accuracy figures are approximate and represent
          the results from the respective project iterations.
          They should be interpreted in the context of the
          corresponding dataset and evaluation setup.
        </p>

      </section>


      {/* Feature Engineering */}

      <section className="detail-section feature-section">

        <div className="detail-section-label">
          <span>04</span>
          FEATURE ENGINEERING & EDA
        </div>

        <div className="detail-two-column">

          <h2>
            Beyond words.
            <br />
            <span>Capturing relationships.</span>
          </h2>

          <div className="detail-copy">

            <p>
              Feature engineering became a major part
              of the later versions of this project.
              I developed approximately 23 custom
              features to capture different characteristics
              and relationships between question pairs.
            </p>

            <p>
              These included token-based similarities,
              question-length characteristics and
              fuzzy matching features.
            </p>

            <p>
              I also expanded the exploratory data
              analysis using different graphs and
              visualisations to investigate patterns
              in the question-pair dataset.
            </p>

            <p>
              t-SNE was explored for dimensionality
              reduction and visual investigation of
              the feature representations.
            </p>

          </div>

        </div>

        <div className="feature-highlight">

          <strong>23</strong>

          <span>
            Approximately 23 custom features explored
            for question-pair analysis in the third iteration
          </span>

        </div>

      </section>


      {/* Model Evaluation */}

      <section className="detail-section models-section">

        <div className="detail-section-label">
          <span>05</span>
          MODEL EVALUATION & SELECTION
        </div>

        <h2>
          Beyond accuracy.
          <br />
          <span>Choosing with purpose.</span>
        </h2>

        <p className="workflow-intro">
          Both Random Forest and XGBoost were evaluated
          for the classification task. Instead of selecting
          a model using accuracy alone, I examined their
          confusion matrices to understand the types
          of classification errors.
        </p>

        <div className="model-grid">

          <article className="model-card">

            <span>MODEL 01</span>

            <h3>Random Forest</h3>

            <p>
              Produced fewer false positive predictions
              than XGBoost in my evaluation. Since false
              positives were an important consideration
              for this task, I selected Random Forest
              for the final implementation.
            </p>

            <div className="model-selection">
              SELECTED MODEL
            </div>

          </article>

          <article className="model-card">

            <span>MODEL 02</span>

            <h3>XGBoost</h3>

            <p>
              Implemented as an alternative classification
              algorithm and compared with Random Forest
              using model evaluation results and
              confusion matrix analysis.
            </p>

          </article>

        </div>

        <p className="model-note">
          The selection was based on the observed false
          positive counts. Actual confusion matrix values
          and additional evaluation metrics can be added
          when documented from the final experiment.
        </p>

      </section>


      {/* Dataset Limitations */}

      <section className="detail-section limitation-section">

        <div className="detail-section-label">
          <span>06</span>
          DATASET LIMITATIONS
        </div>

        <div className="detail-two-column">

          <h2>
            Working within
            <br />
            <span>memory constraints.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The available dataset contained more
              than 400,000 question pairs. However,
              due to the memory limitations of my
              device, I initially worked with
              approximately 30,000 records.
            </p>

            <p>
              This limited the amount of training data
              available for experimentation and became
              one of the challenges I identified during
              the project.
            </p>

            <p>
              I identified batch-wise data loading
              using generators as a potential way to
              process larger portions of the dataset
              without loading all records into memory
              simultaneously. This remains a planned
              improvement for a future version.
            </p>

          </div>

        </div>

        <div className="dataset-comparison">

          <div>
            <span>AVAILABLE DATASET</span>
            <strong>400,000+</strong>
            <p>Question pairs</p>
          </div>

          <div className="dataset-divider"></div>

          <div>
            <span>INITIAL WORKING SUBSET</span>
            <strong>30,000</strong>
            <p>Approximate records used</p>
          </div>

        </div>

      </section>


      {/* Future Scope */}

      <section className="detail-section future-section">

        <div className="detail-section-label">
          <span>07</span>
          FUTURE IMPROVEMENTS
        </div>

        <h2>
          What comes
          <br />
          <span>next?</span>
        </h2>

        <p className="workflow-intro">
          This project has given me an opportunity
          to explore the fundamentals of NLP and
          machine learning. There are several directions
          I would like to investigate to improve
          the existing implementation.
        </p>

        <div className="future-list">

          {futureImprovements.map((item, index) => (

            <div className="future-item" key={index}>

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

          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}

        </div>

      </section>


      {/* Project Links Footer */}

      <footer className="detail-footer">

        <div>

          <span className="footer-kicker">
            EXPLORE THE PROJECT
          </span>

          <h2>
            Built through
            <br />
            <span>experimentation.</span>
          </h2>

          <div className="detail-hero-actions">

            <a
              href="https://github.com/RutvaKothari/Duplicate_Question_Pair"
              target="_blank"
              rel="noopener noreferrer"
              className="detail-button detail-button-primary"
            >
              GitHub Repository ↗
            </a>

            <a
              href="https://duplicatequestionpair-rutvahkothari.streamlit.app/"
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

export default QuoraProject;