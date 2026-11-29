// 1 Navigate to https://www.leafground.com/window.xhtml.
// 2 Click on the Open button to launch a new browser window.
// 3 Switch the control to the newly opened child window.
// 4 Locate the Email text box and enter a valid email address (e.g., testleaf@example.com).
// 5 Close the child window.
// 6 Switch the control back to the parent window.
// 7 Click on the Open Multiple button.
// 8 Print the total number of opened windows in the console.

import {test} from "@playwright/test"

test ('Windows Handling in both Sequential and Conurrent Approach', async({page,context})=>{

    // Navigate to Leafground site
    await page.goto("https://www.leafground.com/window.xhtml")
    
    // Start listening for new window
    // Create event listener and don't resolve the promise
    let parentWindow = context.waitForEvent('page')

    //Click on the Open button to launch a new browser window
    await page.locator("//span[normalize-space()='Open']/parent::button").click()

    //Switch the control to the newly opened child window
    let childWindow = await parentWindow

    //Locate the Email text box and enter a valid email address
    await childWindow.getByRole('textbox', { name: 'E-mail Address' }).fill('chandrutwin@gmail.com')
    
    await page.waitForTimeout(3000)

    //Close the child window
    await childWindow.close()

    //Switch the control back to the parent window
    page.bringToFront()
    
    //Click on the Open Multiple button
    const [multiplePagePromises] = await Promise.all([context.waitForEvent('page'),
        page.locator("//span[text()='Open Multiple']").click()]) //returns array of promise
    //[parentPage] -> has one parent page and two child pages now

    //pages() returns all open pages from the browser context
    const count = multiplePagePromises.context().pages()
        
    //Print the total number of opened windows in the console
    console.log('Total opened windows:', count.length)

})

//Output: Total opened windows: 3