import { useMemo } from 'react';
import { parsePlans, Plan, ApiPlan } from '../PlanModel.tsx';
import rawPlansData from '../../../../assets/data/plans.json';

interface UsePlanDataReturn {
  plans: Plan[];
}

export const usePlanData = (): UsePlanDataReturn => {
  const plans = useMemo(() => parsePlans(rawPlansData as ApiPlan[]), []);

  return { plans };
};
