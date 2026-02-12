const { expect } = require('@playwright/test');
const { default: playwrightConfig } = require('../playwright.config');

class ReferralPage {
    constructor(page) {
        this.page = page;
    }

    async assertReferral(expectedDomain, expectedParam) {
        await this.page.waitForLoadState('networkidle');

        const url = this.page.url();

        // Validate the plan link’s href contains the expected domain
        const currentHost = new URL(url).hostname;
        const originHost = new URL(playwrightConfig.use?.baseURL).hostname;
        expect(url).toContain(expectedDomain);
        
        // Ensure we left Origin
        expect(currentHost).not.toBe(originHost);

        if (expectedParam) {
            expect(url.toLowerCase()).toContain(expectedParam.toLowerCase());
        }

        // Branding confirmation (logo or text)
        const originBranding = this.page.getByAltText(expectedParam)
            .or(this.page.getByText(expectedParam));

        await expect(originBranding.first()).toBeVisible();
    }
}

module.exports = { ReferralPage };