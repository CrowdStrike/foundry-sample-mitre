import { Page, FrameLocator, Response } from '@playwright/test';
import { SocketNavigationPage } from '@crowdstrike/foundry-playwright';

export class MitreRemediationPage extends SocketNavigationPage {
  constructor(page: Page) {
    super(page);
  }

  async openTriageExtension(): Promise<FrameLocator> {
    return this.withTiming(async () => {
      await this.navigateToEndpointDetections();
      await this.openFirstDetection();
      return await this.expandExtensionInSocket('Triage App');
    }, 'Open Triage App extension');
  }

  /**
   * Open the Triage App extension and return the app's lookup of the selected detection
   */
  async openTriageExtensionAndLoadDetection(): Promise<Response> {
    return this.withTiming(async () => {
      await this.navigateToEndpointDetections();
      const detectionResponse = this.page.waitForResponse(
        (response) =>
          response.url().includes('/alerts/entities/alerts/v2') &&
          !!response.request().headers()['x-cs-app-id'],
        { timeout: 60000 }
      );
      await this.openFirstDetection();
      await this.expandExtensionInSocket('Triage App');
      return detectionResponse;
    }, 'Open Triage App extension and load detection');
  }
}
