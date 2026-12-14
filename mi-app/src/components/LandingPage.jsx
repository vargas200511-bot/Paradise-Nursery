import React from "react";

const LandingPage = ({ onGetStarted }) => {
  return (
    <div className="landing_container">
      <div className="landing_overlay">
        <div className="landing_content">
          <div className="landing_left">
            <h1 className="landing_title">Conference Expense Planner</h1>
            <p className="landing_subtitle">
              Plan your next major event with us!
            </p>
            <button
              type="button"
              className="get_started_btn"
              onClick={onGetStarted}
            >
              Get Started
            </button>
          </div>

          <div className="landing_right">
            <p>
              Welcome to <strong>BudgetEase Solutions</strong>, your trusted
              partner in simplifying budget management and financial solutions.
              At BudgetEase, we understand the importance of effective budget
              planning and strive to provide intuitive, user-friendly solutions
              to meet the diverse needs of our clients.
            </p>
            <p>
              With a commitment to efficiency and innovation, we empower
              individuals and businesses to take control of their finances and
              achieve their goals with ease.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
