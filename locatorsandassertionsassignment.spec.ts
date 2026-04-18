    // 1. Create a lead

 import test, {expect} from '@playwright/test'
test('create lead', async({page}) => {
await page.goto("https://leaftaps.com/opentaps/control/main")
await page.locator("#username").fill("Demosalesmanager")
await page.locator("#password").fill("crmsfa")
await page.locator(".decorativeSubmit").click()
await page.getByRole("link", {name:"CRM/SFA"}).click()
await page.getByRole("link", {name:"Leads"}).click()
await page.getByRole("link", {name:"Create Lead"}).click()
await page.locator("#createLeadForm_companyName").fill("Amazon")
await page.locator("#createLeadForm_firstName").fill("Deepak")
await page.locator("#createLeadForm_lastName").fill("Raj")
await page.locator("#createLeadForm_personalTitle").fill("Mass")
await page.locator("#createLeadForm_primaryPhoneNumber").fill("9840133")
await page.locator(".smallSubmit").click()

// Auto Retry Assertion
await expect(page.locator("#viewLead_firstName_sp")).toHaveText("Deepak")
await expect(page.locator("#viewLead_lastName_sp")).toHaveText("Raj")
await expect(page.locator("#viewLead_statusId_sp")).toHaveText("Assigned")
await page.waitForTimeout(3000)

//Non Auto retry Assertion
const fname = await page.locator("#viewLead_firstName_sp").textContent()
expect (fname).toBe("Deepak")
const sname = await page.locator("#viewLead_lastName_sp").textContent()
expect(sname).toBe("Raj")
const stat= page.locator("#viewLead_statusId_sp").textContent()
expect(stat).toBe("Assigned")


//Basic Xpath 
await page.goto("https://leaftaps.com/opentaps/control/logout")
await page.locator("//input[@id='username']").fill("Demosalesmanager")
await page.locator("//input[@id='password']").fill("crmsfa")
await page.locator("//input[@class='decorativeSubmit']").click()
await page.locator("//a[contains(text(),'CRM')]").click()
await page.locator("//a[text()='Leads']").click()
await page.locator("//a[contains(text(),'Create')]").click()
})
