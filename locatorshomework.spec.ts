//Assignment: 2 Edit Lead

import {test} from '@playwright/test'
test ('Edit lead', async({page}) => {
 await page.goto("https://leaftaps.com/opentaps/control/logout")
 await page.getByLabel("Username", {exact:true}).fill("demoCSR")
 await page.getByLabel("password").fill("crmsfa")
 await page.locator(".decorativeSubmit").click()
 await page.getByRole("link", {name:"CRM/SFA"}).click()
 await page.waitForTimeout(3000)
 await page.getByRole("link",{name:"Create Lead"}).click()
 await page.waitForTimeout(3000)
 await page.locator("#createLeadForm_companyName").fill("Amazon")
 await page.waitForTimeout(3000)
 await page.locator("#createLeadForm_firstName").fill("Deepak")
 await page.waitForTimeout(3000)
 await page.locator("#createLeadForm_lastName").fill("Raj")
 await page.waitForTimeout(3000)
await page.locator(".smallSubmit").click()
await page.waitForTimeout(3000)
await page.getByRole("link",{name: "Edit"}).click()
await page.locator("#updateLeadForm_companyName").fill("TCS")
await page.locator('input[value="Update"]').click();
})    

