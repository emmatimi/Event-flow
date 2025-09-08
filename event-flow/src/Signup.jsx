import React, { useState } from "react";
import "./App.css";
import { CiCircleCheck } from "react-icons/ci";
import { PiEyeSlashThin, PiEyeThin } from "react-icons/pi";

const Signup = () => {
  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);

  const nextStep = () => {
    if (step < 4) setStep(step + 1);
  };


  return (
    <div className="event-flow-container">
      <h2 className="event-flow-title">Event Flow</h2>

    {step !== 4 && (
       <div className="steps-wrapper">
        <div className={`step-container ${step === 1 ? "active" : ""} ${step > 1 ? "completed" : ""}`}>
          <div className="step-circle">1</div>
          <div className="step-label">Personal</div>
        </div>

        <div className={`step-line ${step > 1 ? "active" : ""}`}></div>

        <div className={`step-container ${step === 2 ? "active" : ""}${step > 2 ? "completed" : ""}`}>
          <div className="step-circle">2</div>
          <div className="step-label">Verification</div>
        </div>

        <div className={`step-line ${step > 2 ? "active" : ""}`}></div>

        <div className={`step-container ${step === 3 ? "active" : ""}${step > 3 ? "completed" : ""}`}>
          <div className="step-circle">3</div>
          <div className="step-label">Completed</div>
        </div>
      </div>
    )}
     
      <div className="card">
        {step === 1 && (
          <div className="form-step">
            <h3>Registration</h3>
            <div className="form-row">
              <div className="row-name">
                <label>First Name</label>
              <input type="text" />
              </div>
              <div className="row-name">
                <label>Last Name</label>
              <input type="text" />
              </div>
            </div>
            <label>Email</label>
            <input type="email" placeholder="example@email.com" />
            <label>Phone Number</label>
            <input type="tel" placeholder="e.g +234 909 999 9999" />
            <div className="password-wrapper">
              <label>Password</label>
              <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />
              <span
              className="toggle-eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <PiEyeThin size={22} />: <PiEyeSlashThin size={22} />}
            </span>
              </div>
            
            <button className="btn-primary" onClick={nextStep}>
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="form-verify">
            <h3>Email Verification</h3>
            <p>Kindly check your email address or whatsApp for a <br /> token code to complete your verification.</p>
            <div className="otp-container">
      {[0, 1, 2, 3].map((index) => (
        <input
          key={index}
          type="text"
          maxLength="1"
          className="otp-input"
          onChange={(e) => {
            const value = e.target.value.replace(/[^0-9]/g, "");
            e.target.value = value;
            if (value && e.target.nextSibling) {
              e.target.nextSibling.focus(); 
            }
          }}
        />
      ))}
    </div>
            
              <button className="btn-primary" onClick={nextStep}>
                Continue
              </button>
          </div>
        )}

        {step === 3 && (
          <div className="form-step">
            <div className="reg-completed">
              <CiCircleCheck size='159px' className="icon"/>
              <p>Registration completed.</p>
            </div>
              
                <button className="btn-primary" onClick={nextStep}>
                Continue
              </button>
          </div>
        )}

        {step === 4 && (
          <div className="form-step">
            <div className="login">
              <h3>Welcome</h3>

              <div className="login-input">
                <label>Username</label>
                <input type="text" placeholder="johndoe@gmail.com"/>
                <label>Password</label>
                <input type="password" />
                <p>Forgot Password?</p>
                  <button className="btn-primary" onClick={nextStep}>
                Login
              </button>
              <a  href="\Signup" className="go-to-signup">Sign Up</a>
              </div>
            </div>
          </div>

        )}
      </div>
    </div>
  );
};

export default Signup;
