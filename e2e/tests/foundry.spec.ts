import { test, expect } from '../src/fixtures';

test.describe.configure({ mode: 'parallel' });

test.describe('MITRE Attack App E2E Tests', () => {
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status !== testInfo.expectedStatus) {
      const screenshotPath = `test-failure-${testInfo.title.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.png`;
      await page.screenshot({
        path: `test-results/${screenshotPath}`,
        fullPage: true
      });
    }
  });

  test.describe('App Installation and Basic Navigation', () => {
    test('should verify MITRE app accessibility', async ({ mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      await mitreChartPage.verifyMitreMatrixElements();
    });

    test('should navigate to MITRE chart and verify matrix elements', async ({ mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      await mitreChartPage.verifyMitreMatrixElements();
      await mitreChartPage.verifyDetectionData();
    });
  });

  test.describe('App Functionality', () => {
    test('should interact with MITRE techniques', async ({ mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      await mitreChartPage.clickMitreTechnique();
      await mitreChartPage.verifyInteractionResponse();
    });
  });

  test.describe('Falcon API Access', () => {
    test('should load alert aggregates into the matrix', async ({ mitreChartPage }) => {
      const aggregates = mitreChartPage.waitForAppApiResponse('/alerts/aggregates/alerts/v1');
      await mitreChartPage.navigateToInstalledApp();
      expect((await aggregates).status()).toBe(200);
      await mitreChartPage.verifyMatrixRendered();
    });

    test('should read the Jira configuration and list Jira integration accounts', async ({ mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      const accounts = mitreChartPage.waitForAppApiResponse('/plugins/entities/configs/v1');
      await mitreChartPage.openNotifyITConfiguration();
      expect((await accounts).status()).toBe(200);
    });
  });

  test.describe('App Configuration', () => {
    test('should access MITRE wizard configuration', async ({ mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      await mitreChartPage.navigateToWizard();
      await mitreChartPage.verifyWizardForm();
    });
  });

  test.describe('UI Verification', () => {
    test('should verify MITRE app UI components render correctly', async ({ page, mitreChartPage }) => {
      await mitreChartPage.navigateToInstalledApp();
      await page.screenshot({
        path: 'test-results/mitre-chart-full-view.png',
        fullPage: true
      });
      await mitreChartPage.verifyMitreMatrixElements();

      await expect(
        page.locator('.loading, .spinner, [data-testid="loading"], [aria-label*="loading"]')
      ).toHaveCount(0, { timeout: 3000 });
    });
  });

  test.describe('Remediation Extension', () => {
    test('should render Triage App extension in Endpoint Detections', async ({ mitreRemediationPage }) => {
      const iframe = await mitreRemediationPage.openTriageExtension();
      await expect(iframe.locator('body')).not.toBeEmpty();
    });

    test('should load the selected detection in the Triage App extension', async ({ mitreRemediationPage }) => {
      const detection = await mitreRemediationPage.openTriageExtensionAndLoadDetection();
      expect(detection.status()).toBe(200);
    });
  });
});
