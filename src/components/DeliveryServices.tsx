import React, { useState } from 'react'
import { View, Text } from 'react-native'
import StepOneIcon from './deliverySteps/stepOne';
import StepTreeIcon from './deliverySteps/stepTree';
import StepTwoIcon from './deliverySteps/stepTwo';

interface Props {
    step:number
}

const DeliveryServices = ({step}: Props) => {
      const [activeStep, setActiveStep] = useState(step || 0);
        switch (step) {
            case 0:
                return (<StepOneIcon />);
            case 1:
                return (<StepTwoIcon />);
            case 2:
                return (<StepTreeIcon />);
            default:
                return (<StepOneIcon />);
        }
}

export default DeliveryServices
