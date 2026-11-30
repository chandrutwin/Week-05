/* Create a new lead filling the mandatory fields and select the values from the dropdowns using CSV data
parameterization. */

import {expect, test} from "@playwright/test"

// To convert csv file into JS
import {parse} from "csv-parse/sync"

// To read the file and return the content of the path
import fs from "fs"

import path from "path"
// Creating variable to read data form csv
////utf-8 is the file format
let value = fs.readFileSync(path.join(__dirname,'../../../Utils/Data/leafData.csv'),'utf-8')
console.log(value); // Before converting csv to js

// Read data from csv using absolute path
let value1 : any[] = parse(fs.readFileSync(path.join(__dirname,'../../../Utils/Data/leafData.csv')),
{skip_empty_lines : true,columns : true})

console.log(__dirname) //After converting csv to js

//Iterating to pass multiple sets of csv data
for(let details of value1){

test(`Import data from csv file${details.tcId}`,async({page})=>{

 test.setTimeout(120000)

// Navigate to the site
await page.goto('http://leaftaps.com/opentaps/control/main')

// Enter username and password
await page.locator("//label[text()='Username']/following-sibling::input").fill(details.userName)

await page.locator("//label[text()='Password']/following-sibling::input").fill(details.passWord)

//Click Login
 await page.locator("//form[@id='login']/p").nth(2).click()

 //Click CRM/SFA
 await page.locator("//div[@id='label']/a").click()

 //Click Leads
 await page.locator("//a[text()='Leads']").click()

 //Create Leads
 await page.locator("//ul[@class='shortcuts']/li[2]/a").click()

 //Fill mandatory fields such as Company name, First name and Last name
await page.locator("//span[text()='Parent Account']/ancestor::td/preceding-sibling::td/following-sibling::td/input[@name='companyName']").fill(details.companyName)

await page.locator('#createLeadForm_firstName').fill(details.firstName)

await page.locator("[name='lastName']").last().fill(details.lastName)

//Select Direct Mail from the Source dropdown using label
await page.locator("[name='dataSourceId']").selectOption({label  :details.source})

//Select Demo Marketing Campaign from the Marketing Campaign dropdown using value
await page.locator("#createLeadForm_marketingCampaignId").selectOption({value : details.marketingCampaign})

//Get the count and print all the values in the Marketing Campaign dropdown
const marketingOptions = page.locator("//select[@name='marketingCampaignId']/option")

const count = await marketingOptions.count()

console.log(`Total number of dropdown options in Marketing Campaign dropdown: ${count}`);

for (let i = 0; i < count; i++) {

    const marketingOptionText = await marketingOptions.nth(i).textContent()

    console.log(`Dropdown option ${i} : ${marketingOptionText}`);
}

//Select General Services from the Industry dropdown using index
await page.locator("#createLeadForm_industryEnumId").selectOption({index:Number(details.industryIndex)})

//Select INR from the Preferred Currency dropdown
await page.locator("#createLeadForm_currencyUomId").selectOption({index:Number(details.preferredCurrency)})

//Select India from the Country dropdown
await page.locator("[name='generalCountryGeoId']").selectOption({label : details.country})

//Select any state from the State dropdown
await page.locator("[id='createLeadForm_generalStateProvinceGeoId']").selectOption({value :details.state })

//Get the count of all states and print the values in the console
 const stateOptions = page.locator("#createLeadForm_generalStateProvinceGeoId option")

 const statesCount = await  stateOptions.count()

 console.log(`Total number of dropdown options in State dropdown: ${statesCount}`);

 for (let i = 0; i < statesCount; i++) {

    const stateOptionText = await stateOptions.nth(i).textContent()

    console.log(`Dropdown option ${i}: ${stateOptionText}`);
 }

 //Click Create Lead
await page.locator("//input[@value='Create Lead']").click()

//Verify if Create Lead is successful
await expect(page.locator("//div[text()='View Lead']")).toBeVisible()

})
}

/* Output:
[chromium] › VS_TESTLEAF/tests/Week 05/Day 10/HomeworkCsvTest.spec.ts:24:5 › Import data from csv filetc001
Total number of dropdown options in Marketing Campaign dropdown: 9
Dropdown option 0 :  
Dropdown option 1 : Affiliate Sites
Dropdown option 2 : Automobile
Dropdown option 3 : Car and Driver
Dropdown option 4 : Catalog Generating Marketing Campaigns
Dropdown option 5 : Demo Marketing Campaign
Dropdown option 6 : eCommerce Site Internal Campaign
Dropdown option 7 : Pay Per Click Advertising
Dropdown option 8 : Road and Track
Total number of dropdown options in State dropdown: 36
Dropdown option 0: 
Dropdown option 1: ANDAMAN AND NICOBAR
Dropdown option 2: ANDHRA PRADESH
Dropdown option 3: ARUNACHAL PRADESH
Dropdown option 4: ASSAM
Dropdown option 5: BIHAR
Dropdown option 6: CHANDIGARH
Dropdown option 7: CHHATTISGARH
Dropdown option 8: DADRA AND NAGER HAVELI
Dropdown option 9: DAMAN AND DIU
Dropdown option 10: GOA
Dropdown option 11: GUJARAT
Dropdown option 12: HARYANA
Dropdown option 13: HIMACHAL PRADESH
Dropdown option 14: JAMMU AND KASHMIR
Dropdown option 15: JHARKHAND
Dropdown option 16: KARNATAKA
Dropdown option 17: KERALA
Dropdown option 18: LAKSHADWEEP
Dropdown option 19: MADHYA PRADESH
Dropdown option 20: MAHARASHTRA
Dropdown option 21: MANIPUR
Dropdown option 22: MEGHALAYA
Dropdown option 23: MIZORAM
Dropdown option 24: NAGALAND
Dropdown option 25: NEW DELHI
Dropdown option 26: ORISSA
Dropdown option 27: PONDICHERRY
Dropdown option 28: PUNJAB
Dropdown option 29: RAJASTHAN
Dropdown option 30: SIKKIM
Dropdown option 31: TAMILNADU
Dropdown option 32: TRIPURA
Dropdown option 33: UTTAR PRADESH
Dropdown option 34: UTTARANCHAL
Dropdown option 35: WEST BENGAL
  1 passed (40.8s)
 */