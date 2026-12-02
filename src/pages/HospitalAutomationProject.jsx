
import React from "react";
import "./ProjectDetails.css";
import "./HospitalAutomationProject.css";
import { Link } from 'react-router-dom';

import hospitalWorkflow from "../assets/hospital-workflow.png";
import hospitalExecution from "../assets/hospital-automation-execution.png";

const HospitalAutomationProject = () => {

  const workflowSteps = [
    {
      number: "01",
      title: "Patient Form Submission",
      description:
        "The workflow starts when a patient submits a query through a kiosk-style patient form.",
      points: [
        "Collects patient name and age.",
        "Records gender and contact number.",
        "Captures the patient's symptoms and query.",
        "Triggers the n8n workflow automatically after submission."
      ]
    },
    {
      number: "02",
      title: "Patient Data Storage",
      description:
        "The submitted patient information is automatically stored in Google Sheets, creating a central record for further processing.",
      points: [
        "Connects the patient form with Google Sheets.",
        "Stores patient information and symptoms.",
        "Maintains a record of the patient's status and assignment.",
        "Uses a separate doctor database containing department, availability and status information."
      ]
    },
    {
      number: "03",
      title: "AI-Based Symptom Analysis",
      description:
        "OpenAI GPT-4o Mini analyses the patient's symptoms and contextual information to understand the nature of the query.",
      points: [
        "Uses an OpenAI model through the n8n workflow.",
        "Processes the submitted symptoms and patient context.",
        "Interprets the query for department classification.",
        "Uses a structured output parser to process the AI response."
      ]
    },
    {
      number: "04",
      title: "Department Classification",
      description:
        "Based on the AI-generated analysis, the system classifies the patient's query into an appropriate department.",
      points: [
        "General",
        "Emergency",
        "Mental Health",
        "Uses conditional IF nodes to direct the workflow."
      ]
    },
    {
      number: "05",
      title: "Doctor Assignment",
      description:
        "After department classification, the workflow uses conditional routing and doctor records to handle the assignment process.",
      points: [
        "Retrieves doctor information from Google Sheets.",
        "Uses department and availability-related records.",
        "Identifies the relevant doctor for the assignment workflow.",
        "Updates the corresponding patient and doctor records."
      ]
    },
    {
      number: "06",
      title: "Email Notification and Backend Update",
      description:
        "The workflow automatically sends an email notification to the assigned doctor and updates the relevant Google Sheets records.",
      points: [
        "Uses Gmail integration for automated notifications.",
        "Shares the patient's details and query with the doctor.",
        "Updates the assignment information in Google Sheets.",
        "Maintains the workflow status through conditional branches."
      ]
    }
  ];

  const technologies = [
    "n8n",
    "OpenAI GPT-4o Mini",
    "AI Agents",
    "Google Sheets",
    "Google Forms",
    "Gmail API",
    "Structured Output Parser",
    "Conditional Logic",
    "Workflow Automation",
    "Prompt Engineering"
  ];

  const learnings = [
    "Building multi-step automation workflows using n8n.",
    "Integrating form submissions with Google Sheets.",
    "Connecting LLMs with automation workflows.",
    "Using prompt engineering for symptom analysis and classification.",
    "Working with structured AI responses and conditional IF nodes.",
    "Implementing automated email notifications through Gmail.",
    "Managing data updates across multiple workflow branches."
  ];

  const futureImprovements = [
    "Introduce more comprehensive doctor scheduling and appointment management.",
    "Implement stronger validation of patient and doctor records.",
    "Develop a more structured doctor availability and assignment mechanism.",
    "Add an administrative interface to monitor patient requests and assignments.",
    "Introduce human review and escalation for uncertain or high-priority classifications.",
    "Improve error handling, logging and workflow reliability."
  ];

  return (

    <main className="project-detail-page hospital-project">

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

      <section className="detail-hero hospital-hero">

        <div className="detail-kicker">

          <span>04</span>

          <span className="kicker-line"></span>

          AGENTIC AI · WORKFLOW AUTOMATION

        </div>

        <h1>
          Hospital Receptionist
          <br />
          <span>Automation.</span>
        </h1>

        <p className="detail-subtitle">

          An AI-powered hospital receptionist workflow
          designed to automate patient query handling,
          department classification, doctor assignment
          and email notifications using n8n and OpenAI.

        </p>

        <div className="hospital-hero-note">

          <span>PROJECT FOCUS</span>

          <p>
            Connecting AI-powered patient query analysis
            with automated hospital administration workflows.
          </p>

        </div>

      </section>


      {/* Project Overview */}

      <section className="detail-section hospital-overview">

        <div className="detail-section-label">
          <span>01</span>
          PROJECT OVERVIEW
        </div>

        <div className="detail-two-column">

          <h2>
            Automating the
            <br />
            <span>reception workflow.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The Hospital Receptionist Automation project
              is an AI-powered workflow designed to automate
              the initial handling of patient queries and
              streamline the doctor assignment process.
            </p>

            <p>
              Traditionally, handling patient enquiries
              involves collecting patient information,
              understanding their symptoms, identifying
              the appropriate department and coordinating
              with available doctors.
            </p>

            <p>
              To simplify this process, I developed an
              n8n-based automation workflow that connects
              a patient form, Google Sheets, OpenAI GPT-4o
              Mini and Gmail.
            </p>

            <p>
              The AI model analyses the submitted symptoms,
              classifies the query into a department, and
              the automation workflow handles conditional
              routing, doctor assignment, email notifications
              and backend record updates.
            </p>

          </div>

        </div>

      </section>


      {/* Problem and Solution */}

      <section className="detail-section hospital-problem">

        <div className="detail-section-label">
          <span>02</span>
          PROBLEM & SOLUTION
        </div>

        <h2>
          From manual coordination
          <br />
          <span>to automated workflows.</span>
        </h2>

        <div className="hospital-problem-grid">

          <article>

            <span>THE PROBLEM</span>

            <h3>
              Managing patient enquiries involves multiple steps.
            </h3>

            <ul>
              <li>Collecting and organising patient information.</li>
              <li>Understanding patient symptoms and queries.</li>
              <li>Identifying the appropriate hospital department.</li>
              <li>Coordinating doctor assignments and notifications.</li>
              <li>Maintaining updated patient records.</li>
            </ul>

          </article>

          <article>

            <span>THE SOLUTION</span>

            <h3>
              An interconnected AI-powered automation system.
            </h3>

            <ul>
              <li>Automated patient form processing.</li>
              <li>LLM-based symptom analysis and classification.</li>
              <li>Conditional department-based workflow routing.</li>
              <li>Doctor assignment using Google Sheets data.</li>
              <li>Automated email notifications and record updates.</li>
            </ul>

          </article>

        </div>

      </section>


      {/* Complete Workflow Diagram */}

      <section className="detail-section hospital-diagram-section">

        <div className="detail-section-label">
          <span>03</span>
          SYSTEM ARCHITECTURE
        </div>

        <h2>
          How the
          <br />
          <span>system works.</span>
        </h2>

        <p className="workflow-intro">

          The workflow connects patient input, AI-powered
          analysis, department classification, doctor
          assignment and automated communication into
          one connected n8n pipeline.

        </p>

        <figure className="hospital-workflow-figure">

          <img
            src={hospitalWorkflow}
            alt="Hospital receptionist automation infographic showing patient form submission, Google Sheets storage, GPT-4o Mini analysis, department classification, doctor assignment and Gmail notification"
          />

          <figcaption>
            Hospital Receptionist Automation — Complete workflow overview
          </figcaption>

        </figure>

      </section>


      {/* Implementation */}

      <section className="detail-section hospital-implementation">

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

          I structured the workflow into multiple
          connected stages, using AI processing,
          conditional logic and external integrations
          to automate the complete process.

        </p>

        <div className="hospital-step-list">

          {workflowSteps.map((step) => (

            <article
              className="hospital-step"
              key={step.number}
            >

              <div className="hospital-step-number">
                {step.number}
              </div>

              <div className="hospital-step-content">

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


      {/* AI Analysis */}

      <section className="detail-section hospital-ai-section">

        <div className="detail-section-label">
          <span>05</span>
          AI ANALYSIS & CLASSIFICATION
        </div>

        <div className="detail-two-column">

          <h2>
            Understanding
            <br />
            <span>patient queries.</span>
          </h2>

          <div className="detail-copy">

            <p>
              The workflow uses OpenAI GPT-4o Mini to
              interpret the symptoms and contextual
              information submitted through the patient form.
            </p>

            <p>
              Based on the AI-generated response, the
              patient's query is classified into one of
              three departments: General, Emergency or
              Mental Health.
            </p>

            <p>
              A structured output parser processes the
              model's response, which is then passed through
              conditional IF nodes to direct the workflow
              along the relevant execution path.
            </p>

            <p>
              This combination of LLM-based interpretation
              and rule-based workflow routing connects
              natural-language processing with automated
              administrative operations.
            </p>

          </div>

        </div>

        <div className="hospital-department-grid">

          <article>
            <span>01</span>
            <h3>General</h3>
            <p>General department classification.</p>
          </article>

          <article>
            <span>02</span>
            <h3>Emergency</h3>
            <p>Emergency department classification.</p>
          </article>

          <article>
            <span>03</span>
            <h3>Mental Health</h3>
            <p>Mental health department classification.</p>
          </article>

        </div>

      </section>


      {/* Doctor Assignment */}

      <section className="detail-section hospital-assignment">

        <div className="detail-section-label">
          <span>06</span>
          DOCTOR ASSIGNMENT & DATA MANAGEMENT
        </div>

        <div className="detail-two-column">

          <h2>
            Connecting patient
            <br />
            <span>queries with doctors.</span>
          </h2>

          <div className="detail-copy">

            <p>
              Google Sheets acts as the central data
              source for maintaining doctor information.
              The records include doctor names, email
              addresses, phone numbers, ward names,
              available time slots and status.
            </p>

            <p>
              Once the patient's department is identified,
              the workflow uses Google Sheets and conditional
              IF branches to handle the doctor assignment
              process.
            </p>

            <p>
              The corresponding records are updated through
              Google Sheets nodes, allowing patient and
              assignment information to remain connected
              with the automation workflow.
            </p>

          </div>

        </div>

      </section>


      {/* Actual Workflow Execution */}

      <section className="detail-section hospital-execution">

        <div className="detail-section-label">
          <span>07</span>
          WORKFLOW EXECUTION
        </div>

        <h2>
          The automation
          <br />
          <span>in action.</span>
        </h2>

        <p className="workflow-intro">

          The following screenshot shows the actual
          n8n workflow execution, connected Google
          Sheets records and the generated Gmail
          notification.

        </p>

        <figure className="hospital-execution-figure">

          <img
            src={hospitalExecution}
            alt="Actual n8n hospital automation execution with conditional branches, Google Sheets doctor database, patient assignment and Gmail notification"
          />

          <figcaption>
            Actual implementation — n8n execution, Google Sheets and Gmail
          </figcaption>

        </figure>

      </section>


      {/* Email Output */}

      <section className="detail-section hospital-output">

        <div className="detail-section-label">
          <span>08</span>
          AUTOMATED EMAIL NOTIFICATION
        </div>

        <h2>
          Keeping doctors
          <br />
          <span>informed automatically.</span>
        </h2>

        <p className="workflow-intro">

          Once the assignment workflow is executed,
          Gmail sends a notification to the relevant
          doctor with the patient's information and query.

        </p>

        <div className="hospital-email-card">

          <span>EMAIL NOTIFICATION</span>

          <h3>New patient consultation notification</h3>

          <p>
            The email communicates the assigned patient's
            name and query to the relevant doctor.
          </p>

          <div className="hospital-email-example">

            <p>Dear Doctor,</p>

            <p>
              You have a new patient for consultation.
            </p>

            <p>
              Patient details and the submitted query
              are included in the notification.
            </p>

            <p>
              This email was generated automatically
              through the n8n workflow.
            </p>

          </div>

          <small>
            Illustrative email structure based on the
            actual notification shown in the workflow screenshot.
          </small>

        </div>

      </section>


      {/* Key Learnings */}

      <section className="detail-section hospital-learning">

        <div className="detail-section-label">
          <span>09</span>
          KEY LEARNINGS
        </div>

        <h2>
          What I
          <br />
          <span>learned.</span>
        </h2>

        <div className="hospital-learning-list">

          {learnings.map((item, index) => (

            <div
              className="hospital-learning-item"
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


      {/* Future Scope */}

      <section className="detail-section hospital-future">

        <div className="detail-section-label">
          <span>10</span>
          FUTURE IMPROVEMENTS
        </div>

        <h2>
          Where this project
          <br />
          <span>can go next.</span>
        </h2>

        <p className="workflow-intro">

          Some improvements I would like to explore
          in future versions of this project include:

        </p>

        <div className="hospital-future-list">

          {futureImprovements.map((item, index) => (

            <div
              className="hospital-future-item"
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

      <section className="detail-section hospital-technologies">

        <div className="detail-section-label">
          <span>11</span>
          TECHNOLOGIES & TOOLS
        </div>

        <h2>
          Tools behind
          <br />
          <span>the automation.</span>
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

      <footer className="detail-footer hospital-footer">

        <div>

          <span className="footer-kicker">
            HOSPITAL RECEPTIONIST AUTOMATION
          </span>

          <h2>
            Connecting AI
            <br />
            <span>with intelligent workflows.</span>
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

export default HospitalAutomationProject;