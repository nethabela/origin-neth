const { expect } = require('@playwright/test');
const testConfig = require('../config/testConfig');

class PricingPage {
    constructor(page) {
        this.page = page;

        this.addressInput = page.getByRole('combobox', { name: /address/i });
        this.addressOption = page.getByRole('option').first();
        this.plansContainer = page.getByRole('table').filter('[data-id="plan-info-table-desktop"]');
        this.electricityCheckbox = page.getByRole('checkbox', {name: /electricity/i});
        this.planType = this.plansContainer.locator('tr td:nth-child(2)')
        this.planLinks = this.plansContainer.getByRole('link')
    }

    async open(url) {
        await this.page.goto(url, { waitUntil: 'load' });
    }

    async searchAndSelectAddress(address) {
        await this.addressInput.fill(address);
        await this.addressOption.waitFor({ state: 'visible' });
        await this.addressOption.click();
    }

    async assertPlansDisplayed() {
        await expect(this.plansContainer).toBeVisible();
    }

    async uncheckElectricityFilter() {
        if (await this.electricityCheckbox.isChecked()) {
            await this.electricityCheckbox.uncheck();
        }
    }

    async assertGasPlansPresent() {
        this.assertPlansDisplayed()
        // Assert that Gas plans still display
        const count = await this.planType.count();
        for (let i = 0; i < count; ++i) {
            await expect(this.planType.nth(i)).toHaveText(/gas/i);
        }
    }

    async clickFirstPlan() {
        const firstPlanLink = this.planLinks.first();

        await expect(firstPlanLink).toBeVisible();

        const [newPage] = await Promise.all([
            this.page.context().waitForEvent('page'),
            firstPlanLink.click()
        ]);
        // const [maybeNewPage] = await Promise.all([
        //     this.page.context().waitForEvent('page').catch(() => null),
        //     firstPlanLink.click()
        // ]);

        // const finalPage = maybeNewPage ?? page;

        // await finalPage.waitForLoadState('domcontentloaded');

        // return finalPage;
        await newPage.waitForLoadState('domcontentloaded');
        return newPage;
    }
}

module.exports = { PricingPage };