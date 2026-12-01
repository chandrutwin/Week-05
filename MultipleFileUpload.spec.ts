import { expect, test } from "@playwright/test"

import path from "path"

test(`Perform multiple file upload using type = file`, async ({ page }) => {

    await page.goto("https://www.leafground.com/file.xhtml")

    //Perform click action
    let multiFileUpload = await page.locator("//input[@type='file']").last()

    //Using setInputFiles() to upload multiple files
    await multiFileUpload.setInputFiles([
        path.join(__dirname, "../../../Utils/Data/File Download.jpeg"),
        path.join(__dirname, "../../../Utils/Data/Leaf Image.png")
    ])

    // Both file names are shown in the upload list
    await expect(page.locator("[class='ui-fileupload-filename']").filter({ hasText: 'Leaf Image.png' })).toBeVisible()
    await expect(page.locator("[class='ui-fileupload-filename']").filter({ hasText: 'File Download.jpeg' })).toBeVisible()


})