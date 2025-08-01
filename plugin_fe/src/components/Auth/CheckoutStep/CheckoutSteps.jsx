import React, { Fragment } from "react";
import Stepper from '@mui/material/Stepper';
import './CheckoutSteps.css';
import { Step, StepLabel, Typography } from "@mui/material";

const CheckoutSteps = ({ activeStep }) => {
  const steps = [
    {
      label: <Typography>Step1</Typography>,
    },
    {
      label: <Typography>Step2</Typography>,
    },
    
  ];

  const stepStyles = {
    boxSizing: "border-box",
    width:'100%'
  };

  return (
    <Fragment>
      <Stepper alternativeLabel activeStep={activeStep} style={stepStyles} id='checkout-stepper'>
        {steps.map((item, index) => (
          <Step
            key={index}
            active={activeStep === index ? true : false}
            completed={activeStep > index ? true : false}
          >
            <StepLabel
              style={{
                color: activeStep >= index ? "tomato" : "rgba(0, 0, 0, 0.649)",
              }}
              
            >
              {item.label}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
    </Fragment>
  );
};

export default CheckoutSteps;