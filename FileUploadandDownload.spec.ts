/* Automate uploading and downloading a file on the web page without interacting with the Upload and
Download button. */

import { test, expect } from "@playwright/test"

import path from "path"

test(`File upload without using upload button`, async ({ page }) => {

    page.goto('https://the-internet.herokuapp.com/upload')

    //Create event listener
    let fileUploadReference = page.waitForEvent('filechooser')

    // Trigger click action
    await page.locator('#drag-drop-upload').click()

    //Resolve promise of event listener
    const upload = await fileUploadReference

    //Upload file in absolute path
    await upload.setFiles(path.join(__dirname, '../../../Utils/Data/File Download.jpeg'))

    //Assert that the file has been uploaded
    await expect(page.locator("#drag-drop-upload .dz-filename")).toContainText("File Download.jpeg")

})

test.only(`File download without using download button`, async({page})=>{

await page.goto('https://the-internet.herokuapp.com/download')

    //Create event listener
let downloadReference = page.waitForEvent('download')

//Trigger click action
await page.locator("//a[text()='sample.json']").click()

//Resolve listener promise and store the download reference in a variable
const fileDownload = await downloadReference

// To save file in orinigal file name from web site
fileDownload.saveAs(`Data/${fileDownload.suggestedFilename()}`)

// Verify the download
expect(fileDownload).toBeTruthy()
}
)

