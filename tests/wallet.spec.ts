import { test, expect } from '@playwright/test';
import { bootstrap, MetaMaskWallet } from '@tenkeylabs/dappwright';

test('open app with metamask', async () => {
    test.setTimeout(180_000);

    const seed =
        process.env.E2E_METAMASK_SEED ??
        'test test test test test test test test test test test junk';
    const password = process.env.E2E_METAMASK_PASSWORD ?? 'test123456';
    const executablePath = process.env.E2E_CHROMIUM_PATH ?? '/usr/bin/chromium';

    const [wallet, page] = await bootstrap('', {
        wallet: 'metamask',
        version: MetaMaskWallet.recommendedVersion,
        seed,
        password,
        headless: false,
        executablePath,
    });

    await page.goto('https://staging.polyester.ai/');

    const connectButton = page.getByRole('button', { name: /connect/i }).first();
    await expect(connectButton).toBeVisible({ timeout: 30_000 });
    await connectButton.click();

    const metamaskOption = page.getByText(/metamask/i).first();
    await expect(metamaskOption).toBeVisible({ timeout: 30_000 });
    await metamaskOption.click();

    // Approve the connection in MetaMask.
    await wallet.approve();
})