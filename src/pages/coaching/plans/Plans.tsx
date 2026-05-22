import React from 'react';
import { usePlanData } from './hooks/usePlanData';
import { Plan } from './PlanModel.tsx';

import './Plans.css'

const Plans: React.FC = () => {
    const { plans } = usePlanData();

    const renderPlan = (plan: Plan) => (
        <div key={plan.id} className="plan-card">
            <div className="plan-info">
                <h2 className="plan-title">{plan.planType}</h2>
                <p className="plan-description">{plan.description}</p>
                <div className="plan-content">
                    <div className="plan-content-row">
                        <p className="plan-content-title">Key Features</p>
                        <p className="plan-content-body">{plan.keyFeatures}</p>
                    </div>
                    <div className="plan-content-row">
                        <p className="plan-content-title">Duration</p>
                        <p className="plan-content-body">{plan.duration}</p>
                    </div>
                    <div className="plan-content-row">
                        <p className="plan-content-title">Pricing</p>
                        <p className="plan-content-body">{plan.price}</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="plans-page">
            <div>
                <div className="plans-page-hero"></div>
                <div className="plan-list">
                    {plans.map(renderPlan)}
                </div>
            </div>
        </div>
    );
};

export default Plans;
