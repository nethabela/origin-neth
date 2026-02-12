const { test, expect } = require('@playwright/test');
const { PricingPage } = require('../pages/PricingPage');
const { ReferralPage } = require('../pages/ReferralPage');
const { monitorReferral } = require('../utils/helpers');
const testConfig = require('../config/testConfig');

test.describe('Origin Energy pricing referral flow', () => {
    test('Verify user can search address, filter plans, and verify referral handoff', async ({ page, context }) => {
        const pricingPage = new PricingPage(page);

        await pricingPage.open(testConfig.pricingUrl);

        // Address search
        await pricingPage.searchAndSelectAddress(testConfig.address);
        await pricingPage.assertPlansDisplayed();

        // Filter validation
        await pricingPage.uncheckElectricityFilter();
        await pricingPage.assertGasPlansPresent();

        // Monitor referral traffic
        const referralCheck = await monitorReferral(page, testConfig.referralDomain);

        // Click plan and handle new tab
        const referralPage = await pricingPage.clickFirstPlan();
        const emePage = new ReferralPage(referralPage);
        await emePage.assertReferral(testConfig.referralDomain, testConfig.originParam);

        expect(referralCheck()).toBeTruthy();
    });
});