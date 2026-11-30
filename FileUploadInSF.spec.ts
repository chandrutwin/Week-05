//Master the techniques to automate file upload processes in web applications using Playwright.
import { test, expect } from "@playwright/test"

import * as path from "path"


//Launch in non-headless mode
test.use({ headless: false })

test(`Upload File In Salesforce Portal`, async ({ page }) => {

    test.setTimeout(180000);

    await page.goto("https://login.salesforce.com/")

    //Enter Username and Password
    await page.locator("//input[@id='identifier-11']").fill("chandrakumarc21@gmail.com")

    await page.keyboard.press("Enter")

    await page.locator("//input[@name='password']").fill("Nidavellir@9")

    //Click Login
    await page.locator("//button[text()='Log In']").click()

    await page.waitForLoadState("domcontentloaded")

    //Click App Launcher Icon
    await page.locator("//div[@class='slds-icon-waffle']").click()

    await page.waitForTimeout(5000)

    //Click View All
    await page.locator("//button[text()='View All']").click()

    await page.waitForTimeout(2000)

    let searchBox = await page.locator("//input[@placeholder='Search apps or items...']")
    await searchBox.click()
    await page.waitForTimeout(2000)
    //Enter Accounts in App Launcher search box
    await searchBox.fill("Accounts")
    await page.waitForTimeout(2000)

    await page.keyboard.press("Enter")

    await page.waitForTimeout(5000)

    //Click Accounts
    await page.locator("//a[@data-label='Accounts']").click()

    await page.waitForTimeout(2000)


    await page.waitForLoadState("domcontentloaded")

    // Click New button
    await page.locator("//a[@title='New']/div").click()

    await page.waitForTimeout(2000)

    // Enter Account Name
    await page.locator("//div[@part='input-container']/input[@name='Name']").fill("Chandru Kumar")

    // Select Warm from the Rating dropdown
    await page.locator("//button[@aria-label='Rating']").click()

    await page.waitForTimeout(2000)


    await page.locator("//span[text()='Warm']").first().click()

    await page.waitForTimeout(2000)

    // Select Type

    // Open the Type dropdown
    await page.locator("//button[@aria-label='Type']").click();

    // Choose one option from the open list
    await page.locator("//div[@role='listbox']//span[@class='slds-media__body' and normalize-space()='Prospect']").click();

    await page.waitForTimeout(5000)

    // Industry
    const industry = page.locator("button[aria-label='Industry']")
    await industry.click()
    await industry.focus()
    await page.keyboard.press("Enter")
    await page.getByText("Banking", { exact: true }).click()

    await page.waitForTimeout(5000)

    // Ownership
    const ownership = page.locator("button[aria-label='Ownership']")
    await ownership.click()
    await expect(page.getByRole('listbox')).toBeVisible()
    await page.getByRole('listbox').getByText('Public', { exact: true }).click()

    await page.waitForTimeout(5000)

    //Click Save
    await page.locator("//button[@name='SaveEdit']").click()

    await page.waitForLoadState("domcontentloaded")
    await page.waitForTimeout(5000)

    //Assert the Account created
    await expect(page.locator("//span[@title='We found no potential duplicates of this Account.']")).toBeVisible()
    console.log("New account created successfully")

    const filePath = path.join(__dirname, "../../../Utils/Data/File Download.jpeg")

    const [fileChooser] = await Promise.all([
        page.waitForEvent("filechooser"),
        page.locator("//a[@title='Upload Files']").click()
    ])
    await fileChooser.setFiles(filePath)

    await page.getByRole('button', { name: 'Done' }).click()

    let fileUploadAssertion = await page.locator("[title='File Download']").innerText()

    console.log(fileUploadAssertion); //File Download
    await expect(page.locator("[class='fileSize']")).toContainText('12')

}) 

/* Output:
[chromium] › tests/Week 05/Day 10/FileUploadInSF.spec.ts:10:5 › Upload File In Salesforce Portal
New account created successfully
File Download
  1 passed (2.3m) */