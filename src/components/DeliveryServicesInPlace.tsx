import React, { useState } from 'react'
import { View, Text } from 'react-native'
import InprogressIconOne from './deliverySteps/InprogressIconOne';
import InprogressIcon from './deliverySteps/InprogressIconOne';
import InprogressIconTree from './deliverySteps/InprogressIconTree';
import InprogressIconTwo from './deliverySteps/InprogressIconTwo';
import StepOneIcon from './deliverySteps/stepOne';
import StepTreeIcon from './deliverySteps/stepTree';
import StepTwoIcon from './deliverySteps/stepTwo';

interface Props {
    step:number
}

const DeliveryServicesInPlace = ({step}: Props) => {
      const [activeStep, setActiveStep] = useState(step || 0);
        switch (step) {
            case 0:
                return (<InprogressIconOne />);
            case 1:
                return (<InprogressIconTwo />);
            case 2:
                return (<InprogressIconTree />);
            default:
                return (<InprogressIconOne />);
        }
}

export default DeliveryServicesInPlace
