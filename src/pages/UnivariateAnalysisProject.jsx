
import React from "react";
import "./ProjectDetails.css";
import "./UnivariateAnalysisProject.css";
import { Link } from 'react-router-dom';

const UnivariateAnalysisProject = () => {

  const univariateSteps = [
    {
      number: "01",
      title: "Categorical Data Analysis",
      description:
        "Examined categorical variables to understand their frequency and distribution across the e-commerce dataset.",
      points: [
        "Used Seaborn countplot to analyse Payment Method frequencies.",
        "Compared UPI, Credit Card, Debit Card, COD and Wallet transactions.",
        "Created a pie chart to visualise the proportion of orders by Device Type.",
        "Added chart labels, titles and percentage distributions for interpretation."
      ],
      insight:
        "UPI and Credit Card were the most frequently observed payment methods in the analysed dataset."
    },
    {
      number: "02",
      title: "Numerical Distribution Analysis",
      description:
        "Explored numerical variables to understand their frequency distributions, spread and density patterns.",
      points: [
        "Created histograms to analyse Delivery Time in Days.",
        "Used 15 bins to examine delivery-time frequency.",
        "Plotted Order Amount distributions using Seaborn histplot.",
        "Integrated a KDE curve to visualise the underlying density distribution."
      ],
      insight:
        "The Order Amount distribution showed a strong positive skew, with a small number of unusually high-value orders."
    },
    {
      number: "03",
      title: "Skewness Analysis",
      description:
        "Calculated the skewness coefficient to understand the asymmetry of numerical data distributions.",
      points: [
        "Calculated skewness using the Pandas skew() method.",
        "Examined the direction and extent of distribution asymmetry.",
        "Interpreted positive skewness in relation to customer purchasing behaviour."
      ],
      insight:
        "The Order Amount variable recorded a positive skewness of approximately 3.87."
    },
    {
      number: "04",
      title: "Five-Number Summary",
      description:
        "Used statistical measures to understand the central tendency and spread of the Order Amount variable.",
      points: [
        "Calculated the minimum and maximum values.",
        "Computed the 25th percentile (Q1).",
        "Identified the median (Q2).",
        "Calculated the 75th percentile (Q3).",
        "Used the interquartile range to understand data dispersion."
      ],
      insight:
        "The five-number summary provided a compact view of the distribution and highlighted the wide range of order values."
    },
    {
      number: "05",
      title: "Outlier Detection Using IQR",
      description:
        "Applied the Interquartile Range method to identify unusually high or low order amounts.",
      points: [
        "Calculated IQR as Q3 minus Q1.",
        "Established lower and upper outlier boundaries.",
        "Identified records falling outside the calculated boundaries.",
        "Visualised extreme values using a Seaborn boxplot."
      ],
      insight:
        "The analysis identified seven outliers in the Order Amount variable."
    },
    {
      number: "06",
      title: "Statistical Summary",
      description:
        "Calculated descriptive statistical measures to gain a better understanding of the numerical variable.",
      points: [
        "Calculated mean, median and mode.",
        "Compared central tendency measures.",
        "Evaluated the influence of skewness on the mean.",
        "Used descriptive statistics to interpret purchasing patterns."
      ],
      insight:
        "The difference between the mean and median helped demonstrate the effect of extreme order values."
    }
  ];

  const profilingFeatures = [
    {
      number: "01",
      title: "Dataset Overview",
      description:
        "Provides an overall summary of the dataset, including the number of observations, variables, and dataset-level statistics."
    },
    {
      number: "02",
      title: "Variable-Level Analysis",
      description:
        "Generates detailed information about individual columns, their data types, distributions and statistical characteristics."
    },
    {
      number: "03",
      title: "Missing Value Analysis",
      description:
        "Identifies missing observations and provides missing-value statistics to help understand data completeness."
    },
    {
      number: "04",
      title: "Duplicate Value Inspection",
      description:
        "Provides information about duplicate observations and helps identify potential data-quality issues."
    },
    {
      number: "05",
      title: "Correlation Analysis",
      description:
        "Provides correlation summaries and visual representations to explore relationships between numerical variables."
    },
    {
      number: "06",
      title: "Visual Data Exploration",
      description:
        "Generates distribution plots, statistical visualisations and relationship summaries as part of the automated report."
    },
    {
      number: "07",
      title: "HTML Report Generation",
      description:
        "Exports the profiling results into an interactive HTML report that can be opened and explored independently."
    }
  ];

  const technologies = [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "YData Profiling",
    "Jupyter Notebook",
    "Google Colab",
    "Exploratory Data Analysis",
    "Statistical Analysis",
    "Correlation Analysis",
    "Data Visualization"
  ];

  const learnings = [
    "Performing exploratory data analysis on real-world datasets.",
    "Understanding categorical and numerical data distributions.",
    "Creating meaningful visualisations using Matplotlib and Seaborn.",
    "Interpreting skewness and statistical distributions.",
    "Detecting outliers using the Interquartile Range method.",
    "Understanding descriptive statistics and five-number summaries.",
    "Using automated data-profiling libraries to generate comprehensive reports.",
    "Exploring missing values, duplicate records and variable relationships.",
    "Generating HTML-based profiling reports using Python."
  ];

  const futureImprovements = [
    "Perform more detailed pairwise analysis between selected variables.",
    "Explore relationships between categorical and numerical variables.",
    "Investigate correlation patterns using additional statistical methods.",
    "Perform deeper analysis of missing values and data-quality issues.",
    "Compare manual EDA results with automated profiling reports.",
    "Explore interactive visualisation tools for more detailed analysis."
  ];

  return (

    <main className="project-detail-page eda-project">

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

      <section className="detail-hero eda-hero">

        <div className="detail-kicker">

          <span>08</span>

          <span className="kicker-line"></span>

          DATA SCIENCE · EXPLORATORY DATA ANALYSIS

        </div>

        <h1>
          Exploring Data,
          <br />
          <span>Finding Patterns.</span>
        </h1>

        <p className="detail-subtitle">

          A practical exploration of data through
          statistical analysis, visualisation and
          automated profiling — uncovering distributions,
          identifying outliers and understanding
          relationships between variables.

        </p>

        <div className="eda-hero-info">

          <div>
            <span>PART 01</span>
            <p>Univariate Analysis</p>
          </div>

          <div>
            <span>PART 02</span>
            <p>Automated Data Profiling</p>
          </div>

          <div>
            <span>DATASETS</span>
            <p>E-commerce & Titanic</p>
          </div>

        </div>

      </section>


      {/* Overview */}

      <section className="detail-section eda-overview">

        <div className="detail-section-label">
          <span>01</span>
          PROJECT OVERVIEW
        </div>

        <div className="detail-two-column">

          <h2>
            Understanding data
            <br />
            <span>before decisions.</span>
          </h2>

          <div className="detail-copy">

            <p>
              This project focuses on exploring and
              understanding datasets through two
              complementary approaches: manually
              implemented Univariate Analysis and
              automated Data Profiling.
            </p>

            <p>
              In the first part, I performed a detailed
              analysis of an e-commerce orders dataset,
              examining categorical and numerical
              variables through statistical calculations
              and visualisations.
            </p>

            <p>
              In the second part, I explored the YData
              Profiling library using a Titanic dataset
              to generate an automated report containing
              dataset statistics, variable-level
              information, data-quality insights and
              correlation summaries.
            </p>

            <p>
              Together, these exercises helped me
              understand both the manual analytical
              process and the value of automated
              exploratory data analysis tools.
            </p>

          </div>

        </div>

      </section>


      {/* Part One */}

      <section className="detail-section eda-univariate">

        <div className="detail-section-label">
          <span>02</span>
          PART 01 · UNIVARIATE ANALYSIS
        </div>

        <h2>
          One variable.
          <br />
          <span>Deeper understanding.</span>
        </h2>

        <p className="workflow-intro">

          I independently performed univariate
          analysis on an e-commerce orders dataset
          to understand individual variables,
          their distributions, frequency patterns
          and statistical characteristics.

        </p>

        <div className="eda-dataset-card">

          <span>DATASET STRUCTURE</span>

          <h3>E-commerce Orders</h3>

          <p>
            The dataset included order information,
            payment methods, device types, delivery
            duration, order amounts and session
            duration.
          </p>

          <div className="eda-column-tags">

            {[
              "Order_ID",
              "Payment_Method",
              "Device_Type",
              "Delivery_Time_Days",
              "Order_Amount_USD",
              "Session_Duration_Mins"
            ].map((column) => (
              <span key={column}>{column}</span>
            ))}

          </div>

        </div>

        <div className="eda-analysis-list">

          {univariateSteps.map((step) => (

            <article
              className="eda-analysis-step"
              key={step.number}
            >

              <div className="eda-step-number">
                {step.number}
              </div>

              <div className="eda-step-content">

                <h3>{step.title}</h3>

                <p>{step.description}</p>

                <ul>
                  {step.points.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>

                <div className="eda-insight">

                  <span>ANALYTICAL OBSERVATION</span>

                  <p>{step.insight}</p>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* Statistical Results */}

      <section className="detail-section eda-statistics">

        <div className="detail-section-label">
          <span>03</span>
          STATISTICAL OBSERVATIONS
        </div>

        <h2>
          Looking beyond
          <br />
          <span>the average.</span>
        </h2>

        <p className="workflow-intro">

          The Order Amount variable provided useful
          insights into purchasing behaviour and
          distribution patterns.

        </p>

        <div className="eda-stat-grid">

          <article>
            <span>MEAN</span>
            <h3>$212.94</h3>
            <p>Average order amount</p>
          </article>

          <article>
            <span>MEDIAN</span>
            <h3>$84.75</h3>
            <p>Middle order amount</p>
          </article>

          <article>
            <span>SKEWNESS</span>
            <h3>3.87</h3>
            <p>Positive right-skewed distribution</p>
          </article>

          <article>
            <span>OUTLIERS</span>
            <h3>07</h3>
            <p>Detected using the IQR method</p>
          </article>

        </div>

        <div className="eda-five-number">

          <h3>Five-number summary · Order Amount (USD)</h3>

          <div className="eda-summary-row">
            <span>Minimum</span>
            <strong>$27.60</strong>
          </div>

          <div className="eda-summary-row">
            <span>First Quartile (Q1)</span>
            <strong>$53.54</strong>
          </div>

          <div className="eda-summary-row">
            <span>Median (Q2)</span>
            <strong>$84.75</strong>
          </div>

          <div className="eda-summary-row">
            <span>Third Quartile (Q3)</span>
            <strong>$138.54</strong>
          </div>

          <div className="eda-summary-row">
            <span>Maximum</span>
            <strong>$2,599.00</strong>
          </div>

        </div>

      </section>


      {/* Part Two */}

      <section className="detail-section eda-profiling">

        <div className="detail-section-label">
          <span>04</span>
          PART 02 · AUTOMATED DATA PROFILING
        </div>

        <h2>
          A complete picture
          <br />
          <span>through automation.</span>
        </h2>

        <p className="workflow-intro">

          In the second part, I explored automated
          data profiling using the YData Profiling
          library. Instead of manually creating
          every individual statistical summary
          and visualisation, I used the library
          to generate a comprehensive dataset report.

        </p>

        <div className="eda-dataset-card">

          <span>DATASET USED</span>

          <h3>Titanic Dataset</h3>

          <p>
            Loaded the Titanic dataset using Pandas
            and inspected the initial records before
            generating the profiling report.
          </p>

          <div className="eda-column-tags">

            {[
              "PassengerId",
              "Survived",
              "Pclass",
              "Name",
              "Sex",
              "Age",
              "SibSp",
              "Parch",
              "Ticket",
              "Fare",
              "Cabin",
              "Embarked"
            ].map((column) => (
              <span key={column}>{column}</span>
            ))}

          </div>

        </div>

        <div className="eda-library-note">

          <span>LIBRARY USED</span>

          <h3>YData Profiling</h3>

          <p>
            Used ProfileReport(df) to generate
            a comprehensive automated profiling
            report and exported the result as
            an HTML file using to_file().
          </p>

          <pre>
            {`from ydata_profiling import ProfileReport

prof = ProfileReport(df)

prof.to_file(output_file="output.html")`}
          </pre>

        </div>

        <div className="eda-profiling-grid">

          {profilingFeatures.map((feature) => (

            <article
              className="eda-profile-feature"
              key={feature.number}
            >

              <span>{feature.number}</span>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </article>

          ))}

        </div>

      </section>


      {/* Comparison */}

      <section className="detail-section eda-comparison">

        <div className="detail-section-label">
          <span>05</span>
          TWO APPROACHES TO DATA EXPLORATION
        </div>

        <h2>
          Manual analysis meets
          <br />
          <span>automated profiling.</span>
        </h2>

        <div className="eda-comparison-grid">

          <article>

            <span>UNIVARIATE ANALYSIS</span>

            <h3>Manual exploration</h3>

            <ul>
              <li>Individually selected variables.</li>
              <li>Created plots using Matplotlib and Seaborn.</li>
              <li>Calculated statistical measures using Pandas.</li>
              <li>Interpreted distributions and outliers.</li>
              <li>Analysed the E-commerce Orders dataset.</li>
            </ul>

          </article>

          <article>

            <span>AUTOMATED PROFILING</span>

            <h3>Library-based exploration</h3>

            <ul>
              <li>Generated an automated profiling report.</li>
              <li>Reviewed dataset-level statistics.</li>
              <li>Inspected missing and duplicate values.</li>
              <li>Explored correlation summaries and visualisations.</li>
              <li>Analysed the Titanic dataset.</li>
            </ul>

          </article>

        </div>

      </section>


      {/* Learnings */}

      <section className="detail-section eda-learning">

        <div className="detail-section-label">
          <span>06</span>
          KEY LEARNINGS
        </div>

        <h2>
          What I
          <br />
          <span>learned.</span>
        </h2>

        <div className="eda-learning-list">

          {learnings.map((item, index) => (

            <div
              className="eda-learning-item"
              key={index}
            >

              <span>
                {String(index + 1).padStart(2, "0")}
              </span>

              <p>{item}</p>

            </div>

          ))}

        </div>

      </section>


      {/* Future Improvements */}

      <section className="detail-section eda-future">

        <div className="detail-section-label">
          <span>07</span>
          FUTURE EXPLORATIONS
        </div>

        <h2>
          Going deeper
          <br />
          <span>with data.</span>
        </h2>

        <p className="workflow-intro">

          Some areas I would like to explore
          further in future iterations include:

        </p>

        <div className="eda-future-list">

          {futureImprovements.map((item, index) => (

            <div
              className="eda-future-item"
              key={index}
            >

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
          <span>the analysis.</span>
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

      <footer className="detail-footer eda-footer">

        <div>

          <span className="footer-kicker">
            DATA SCIENCE · EXPLORATORY DATA ANALYSIS
          </span>

          <h2>
            Every dataset
            <br />
            <span>has a story to tell.</span>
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

export default UnivariateAnalysisProject;