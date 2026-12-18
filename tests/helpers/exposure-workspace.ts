import { type Page } from '@playwright/test';

export async function closeDialog(page: Page) {
  const close = page.getByRole('button', { name: 'Close dialog', exact: true });
  if (await close.isVisible()) await close.click();
  if(await page.getByRole('button',{name:'Portfolio',exact:true}).getAttribute('aria-pressed')==='true')await page.getByRole('button',{name:'Exposure',exact:true}).click();
}
export async function openHistory(page: Page) {
  await closeDialog(page);
  await page.getByRole('button', { name: 'History', exact: true }).click();
}
export async function openEvents(page: Page) {
  await closeDialog(page);
  const events = page.getByRole('button', { name: 'Events', exact: true });
  if (await events.getAttribute('aria-expanded') !== 'true') await events.click();
}
export async function openPortfolio(page: Page) {
  await closeDialog(page);
  await page.getByRole('button', { name: 'Portfolio', exact: true }).click();
  const options=page.getByRole('button',{name:'Portfolio options',exact:true});
  if(await options.isVisible())await options.click();
  const details=page.getByRole('button',{name:'Portfolio details',exact:true});
  if(await details.count()&&await details.getAttribute('aria-expanded')==='false')await details.click();
}
export async function openFilters(page: Page) {
  await closeDialog(page);
  const filters = page.getByRole('button', { name: 'Filter locations', exact: true });
  if (await filters.getAttribute('aria-expanded') !== 'true') await filters.click();
}
export async function openLocations(page: Page) {
  await closeDialog(page);
  const views=page.getByRole('group',{name:'Location view',exact:true});
  if(await views.isVisible()) {
    // Selecting Locations also dismisses mobile panels, even when already selected.
    await views.getByRole('button',{name:'Locations',exact:true}).click();
    return;
  }
  // Desktop panels can coexist with the table. Resuming a case may dismiss
  // them asynchronously, so do not race that transition to click a close button.
  const table = page.getByRole('button', { name: 'Locations', exact: true });
  if (await table.getAttribute('aria-expanded') !== 'true') await table.click();
}

export async function openExport(page: Page) {
  await openLocations(page);
  const menu=page.locator('.exposure-exports');
  if(await menu.getAttribute('open')===null)await menu.locator('summary').click();
}

export async function openEvidence(page: Page) {
  const button=page.getByRole('button',{name:/^Evidence [＋+−]$/,exact:true});
  const views=page.getByRole('group',{name:'Location view',exact:true});
  // Mobile tools and evidence share the panel area. Dismiss the tool first so
  // its panel-change effect cannot close evidence immediately after opening it.
  const close=page.getByRole('button',{name:'Close side panel',exact:true});
  if(await views.isVisible() && await close.isVisible())await close.click();
  if(!await button.isVisible() && await views.isVisible())await views.getByRole('button',{name:'Map',exact:true}).click();
  if(await button.getAttribute('aria-expanded')!=='true')await button.click();
}
