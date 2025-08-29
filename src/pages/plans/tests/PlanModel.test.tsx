import { toPlanType, PlanType, PricingStrategy, toPricingStrategy } from '../PlanModel'

describe('toPlanType', () => {
    test('converts personalized coaching to PLAN_TYPE_PERSONALIZED_COACHING', () => {
        expect(toPlanType("PLAN_PERSONALIZED_COACHING")).toBe(PlanType.PLAN_TYPE_PERSONALIZED_COACHING);
    });

    test('converts 12-week marathon training to PLAN_TYPE_TWELVE_WEEK_MARATHON', () => {
        expect(toPlanType("PLAN_TWELVE_WEEK_MARATHON")).toBe(PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON);
    });

    test('converts strength programming to PLAN_TYPE_STRENGTH_COACHING', () => {
        expect(toPlanType("PLAN_STRENGTH_COACHING")).toBe(PlanType.PLAN_TYPE_STRENGTH_COACHING);
    });

    test('converts unknown plan type to PLAN_TYPE_UNSPECIFIED', () => {
        expect(toPlanType("PLAN_UNKNOWN_TYPE")).toBe(PlanType.PLAN_TYPE_UNSPECIFIED);
    });

    test('converts monthly pricing strategy to PRICING_STRATEGY_MONTHLY', () => {
        expect(toPricingStrategy("PRICING_STRATEGY_MONTHLY")).toBe(PricingStrategy.PRICING_STRATEGY_MONTHLY);
    });

    test('converts one-time pricing strategy to PRICING_STRATEGY_ONE_TYPE', () => {
        expect(toPricingStrategy("PRICING_STRATEGY_ONE_TIME")).toBe(PricingStrategy.PRICING_STRATEGY_ONE_TIME);
    });
    
    test('converts unknown pricing strategy to PRICING_STRATEGY_UNSPECIFIED', () => {
        expect(toPricingStrategy("PRICING_UNKNOWN_STRATEGY")).toBe(PricingStrategy.PRICING_STRATEGY_UNSPECIFIED);
    });
});