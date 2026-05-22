
enum PlanType {
    PLAN_TYPE_UNSPECIFIED = "Unspecified Programming",
    PLAN_TYPE_PERSONALIZED_COACHING = "Personalized Coaching",
    PLAN_TYPE_TWELVE_WEEK_MARATHON = "12-Week Marathon Training",
    PLAN_TYPE_STRENGTH_COACHING = "Strength Programming",
}

const toPlanType = (planType: string): PlanType => {
    if (planType == "PLAN_PERSONALIZED_COACHING") {
        return PlanType.PLAN_TYPE_PERSONALIZED_COACHING;
    }
    if (planType == "PLAN_TWELVE_WEEK_MARATHON") {
        return PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON;
    }
    if (planType == "PLAN_STRENGTH_COACHING") {
        return PlanType.PLAN_TYPE_STRENGTH_COACHING;
    }
    return PlanType.PLAN_TYPE_UNSPECIFIED
}

enum PricingStrategy {
    PRICING_STRATEGY_MONTHLY = "Priced per month",
    PRICING_STRATEGY_ONE_TIME = "Purchased once",
    PRICING_STRATEGY_UNSPECIFIED = "Unknown pricing",
}

const toPricingStrategy = (pricingStrategy: string): PricingStrategy => {
    if (pricingStrategy == "PRICING_STRATEGY_MONTHLY") {
        return PricingStrategy.PRICING_STRATEGY_MONTHLY;
    }
    if (pricingStrategy == "PRICING_STRATEGY_ONE_TIME") {
        return PricingStrategy.PRICING_STRATEGY_ONE_TIME;
    }
    return PricingStrategy.PRICING_STRATEGY_UNSPECIFIED
}

const formatShortPriceString = (price: string, pricingStrategy: PricingStrategy): string => {
    const shortPriceString = '$' + Math.trunc(parseFloat(price));
    if (pricingStrategy == PricingStrategy.PRICING_STRATEGY_ONE_TIME) {
        return shortPriceString + ' paid once';
    } else if (pricingStrategy == PricingStrategy.PRICING_STRATEGY_MONTHLY) {
        return shortPriceString + '/month';
    }
    return shortPriceString;
}

const formatDuration = (pricingStrategy: PricingStrategy, planType: PlanType): string => {
    if (pricingStrategy == PricingStrategy.PRICING_STRATEGY_MONTHLY) {
        return 'Ongoing, month-to-month';
    }
    if (pricingStrategy == PricingStrategy.PRICING_STRATEGY_ONE_TIME) {
        if (planType == PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON) {
            return '12 weeks';
        }
        return 'Delivered once at the start of a training block';
    }
    return ''
}

export interface ApiPlan {
    id: string;
    plan_type: string;
    price: string;
    pricing_strategy: string;
    description: string;
    key_features: string;
}

export interface Plan {
    id: string;
    planType: PlanType;
    price: string;
    duration: string;
    description: string;
    keyFeatures: string;
}

// Transforms raw API to parsed format used for rendering.
export const parsePlans = (rawPlans: ApiPlan[]): Plan[] => {
    return rawPlans.map(plan => {
        const planType = toPlanType(plan.plan_type);
        const pricingStrategy = toPricingStrategy(plan.pricing_strategy);
        return (
            {
                id: plan.id,
                planType,
                price: formatShortPriceString(plan.price, pricingStrategy),
                duration: formatDuration(pricingStrategy, planType),
                description: plan.description,
                keyFeatures: plan.key_features,
            }
        )
    });
};

export { toPlanType, PlanType, toPricingStrategy, PricingStrategy, formatShortPriceString, formatDuration };