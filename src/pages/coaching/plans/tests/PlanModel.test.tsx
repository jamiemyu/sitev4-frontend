import { ApiPlan, toPlanType, PlanType, PricingStrategy, toPricingStrategy, formatShortPriceString, formatDuration, parsePlans } from '../PlanModel'

describe('parsePlans', () => {
    test('converts plans', () => {
        const apiPlans: ApiPlan[] = [
            {
                id: '1',
                plan_type: 'PLAN_PERSONALIZED_COACHING',
                price: '150.00',
                pricing_strategy: 'PRICING_STRATEGY_MONTHLY',
                description: 'Personalized coaching description',
                key_features: 'Personalized coaching key features',
            },
            {
                id: '2',
                plan_type: 'PLAN_TWELVE_WEEK_MARATHON',
                price: '200.00',
                pricing_strategy: 'PRICING_STRATEGY_ONE_TIME',
                description: '12-week plan description',
                key_features: '12-week plan key features',
            },
            {
                id: '3',
                plan_type: 'PLAN_STRENGTH_COACHING',
                price: '100.00',
                pricing_strategy: 'PRICING_STRATEGY_MONTHLY',
                description: 'Strength training description',
                key_features: 'Strength training key features',
            },
        ];
        expect(parsePlans(apiPlans)).toStrictEqual([
            {
                id: '1',
                planType: PlanType.PLAN_TYPE_PERSONALIZED_COACHING,
                price: '$150/month',
                duration: 'Ongoing, month-to-month',
                description: 'Personalized coaching description',
                keyFeatures: 'Personalized coaching key features',
            },
            {
                id: '2',
                planType: PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON,
                price: '$200 paid once',
                duration: '12 weeks',
                description: '12-week plan description',
                keyFeatures: '12-week plan key features',
            },
            {
                id: '3',
                planType: PlanType.PLAN_TYPE_STRENGTH_COACHING,
                price: '$100/month',
                duration: 'Ongoing, month-to-month',
                description: 'Strength training description',
                keyFeatures: 'Strength training key features',
            },
        ]);
    });
})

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
});

describe('toPricingStrategy', () => {
    test('converts monthly pricing strategy to PRICING_STRATEGY_MONTHLY', () => {
        expect(toPricingStrategy("PRICING_STRATEGY_MONTHLY")).toBe(PricingStrategy.PRICING_STRATEGY_MONTHLY);
    });

    test('converts one-time pricing strategy to PRICING_STRATEGY_ONE_TIME', () => {
        expect(toPricingStrategy("PRICING_STRATEGY_ONE_TIME")).toBe(PricingStrategy.PRICING_STRATEGY_ONE_TIME);
    });

    test('converts unknown pricing strategy to PRICING_STRATEGY_UNSPECIFIED', () => {
        expect(toPricingStrategy("PRICING_UNKNOWN_STRATEGY")).toBe(PricingStrategy.PRICING_STRATEGY_UNSPECIFIED);
    });
});

describe('formatShortPriceString', () => {
    test('Removes cents', () => {
        expect(formatShortPriceString('100.00', PricingStrategy.PRICING_STRATEGY_MONTHLY)).not.toContain('.00');
    })

    test('Adds dollar sign', () => {
        expect(formatShortPriceString('100.00', PricingStrategy.PRICING_STRATEGY_MONTHLY)).toContain('$');
    })

    test('Formats monthly pricing', () => {
        expect(formatShortPriceString('100.00', PricingStrategy.PRICING_STRATEGY_MONTHLY)).toBe('$100/month');
    })

    test('Formats one time pricing', () => {
        expect(formatShortPriceString('100.00', PricingStrategy.PRICING_STRATEGY_ONE_TIME)).toBe('$100 paid once');
    })
});

describe('formatDuration', () => {
    test('formats as "Ongoing, month-to-month" when PRICING_STRATEGY_MONTHLY', () => {
        expect(formatDuration(PricingStrategy.PRICING_STRATEGY_MONTHLY, PlanType.PLAN_TYPE_PERSONALIZED_COACHING))
            .toBe('Ongoing, month-to-month');
    })

    test('formats as "12 weeks" when PRICING_STRATEGY_ONE_TIME and PLAN_TYPE_TWELVE_WEEK_MARATHON', () => {
        expect(formatDuration(PricingStrategy.PRICING_STRATEGY_ONE_TIME, PlanType.PLAN_TYPE_TWELVE_WEEK_MARATHON)).toBe('12 weeks');
    })

    test('formats as "Delivered once at the start of a training block" when PRICING_STRATEGY_ONE_TIME', () => {
        expect(formatDuration(PricingStrategy.PRICING_STRATEGY_ONE_TIME, PlanType.PLAN_TYPE_PERSONALIZED_COACHING))
            .toBe('Delivered once at the start of a training block');
    })
});