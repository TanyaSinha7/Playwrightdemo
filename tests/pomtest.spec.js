import {test, expect, chromium} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { CartPage } from '../pages/Cartpage';

test.skip('test', async ({page}) =>{
 await page.goto("https://www.demoblaze.com/")
 await page.click('id=login2')
 await page.fill('#loginusername', 'pavanol')
 await page.fill('#loginpassword','test@123')
 await page.click("//button[normalize-space()='Log in']")
 const logoutlink=await page.locator("//button[normalize-space()='Log out']")
 //await expect(logoutlink).toBeVisible();
 //await page.close()
 

 const links = await page.$$('a')

 for (const link of links){
    const linktext=await link.textContent();
    console.log(linktext);

 }

         
 const products = await page.$$('//div[@id="tbodyid"]/div/div/div/h4/a')

 for(const product of products){
    const productName = await product.textContent();
    console.log(productName)
 }
})

test.skip('softassertions', async ({page}) =>{
 await page.goto("https://www.demoblaze.com/")
 await expect.soft(page).toHaveTitle("STORE123")
 await expect.soft(page).toHaveURL("https://www.demoblaze.com/")
 await expect.soft(page.locator('.navbar-brand')).toBeVisible()
})

test.skip('handle radio buttons',async ({page})=>{
   await page.goto('https://testautomationpractice.blogspot.com/')
   await page.locator("//input[@id='female']").check();
   ///await expect(await page.locator("input")).toBeChecked();
   await expect(await page.locator("//input[@id='female']")).toBeChecked()
  /// await expect(await page.locator("//input[@id='male']")).toBeChecked();
   
   await page.waitForTimeout(4000)
})

test.skip('handle checkboxes', async({page})=>{
  await page.goto('https://testautomationpractice.blogspot.com/')
  //inputbox - firstname
 // await expect(await page.locator("//input[@id='name']")).toBeVisible();
 // await expect(await page.locator("//input[@id='name']")).toBeEmpty();
 //await expect(await page.locator("//input[@id='name']")).toBeEditable();
 // await expect(await page.locator("//input[@id='name']")).toBeEnabled()

  await page.fill("//input[@id='name']",'John')

//single checkbox
await page.check("//input[@id='monday' and @type='checkbox']")

await expect(await page.locator("//input[@id='monday' and @type='checkbox']").isChecked()).toBeTruthy()
await expect(await page.locator("//input[@id='sunday' and @type='checkbox']").isChecked()).toBeFalsy()
  
//multiple checkboxes
const checkboxLocator=[
      "//input[@id='monday' and @type='checkbox']",
      "//input[@id='sunday' and @type='checkbox']",
      "//input[@id='saturday' and @type='checkbox']"
];

for(const locator of checkboxLocator){
    if(await page.locator(locator).isChecked()
    ){
    await page.locator(locator).uncheck();
    }
}
await page.waitForTimeout(5000)
})

test.skip("handle dropdowns",async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
  await page.locator("#country").selectOption({index:1});
  await page.selectOption("#country",'India');

  //Assertions
  //1)check number of options in dropdown - approach 1
  //const options=await page.locator('#country option')
  //await expect(options).toHaveCount(10);

  //2)check number of options in dropdown - approach 2
  //const options = await page.$$('#country option')
  //await expect(options.length).toBe(10);

  //3)check presence of value in the dropdown 
 //const content= await page.locator('#country').textContent()
 //await expect(content.includes('India')).toBeTruthy();

 //4)check presence of value in the dropdown - approach 2 - using looping
 /* const options = await page.$$('#country option')
  let status=false;

  for(const option of options){
    let value =await option.textContent()
    if(value.includes('France')){
        status =true;
        break;
    }

}
  expect (status).toBeTruthy();
*/
  //4)sSelect option from dropdown using loop
  const options = await page.$$("//select[@id='country']/option")
  

  for(const option of options){
    let value =await option.textContent()
    if(value.includes('France')){
        await page.selectOption("//select[@id='country']", value)
        break;
    }

}
  
  await page.waitForTimeout(5000)
})

test.skip("handle multi dropdown", async({page})=>{
   
     await page.goto("https://testautomationpractice.blogspot.com/")
     await page.selectOption('#option',['Blue','Red','Yellow'])

     //assertions
     //1)check number of options in dropdown
      const options = await page.locator('#colors option')
      await expect(options).toHaveCount(5)

      
      //2)check number of options in dropdown using JS array
      //const options = await page.$$('#colors option')

      await expect(options.length).toBe(5);

      //3)check presence of value to be dropdown
      const content=await page.locator('#colors').textContent()
      await expect(content.includes('Blue')).toBeTruthy()
      
})
 
test.skip("Auto suggest dropdowns", async({page})=>{
   await page.goto('https://www.redbus.in')

   await page.locator("//input[@id='srcinput']").fill('Delhi');
   await page.waitForSelector("//div[@aria-label='Search suggestions']/div[@role='listbox']/div/div/div[1]/div/div")
   const fromCityOptions=await page.$$("//div[@aria-label='Search suggestions']/div[@role='listbox']/div/div/div[1]/div/div")
   for(let option of fromCityOptions){
    const value= await option.textContent()
   console.log(value)
   if(value.includes('Anand Vihar')){
    await option.click()
    break;
   }
   }
})

test.skip("Alert with ok", async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
  
  //Enabling alert handling
  page.on('dialog', async dialog=>{
    expect(dialog.type()).toContain('prompt')
    expect(dialog.message()).toContain('Please enter your name:')
    expect(dialog.defaultValue()).toContain('Harry Potter')
    await dialog.accept("john")
    
  })

  await page.click("//button[normalize-space()='Prompt Alert']")
  await expect(page.locator("//p[@id='demo']")).toHaveText("Hello john! How are you today?")
  await page.waitForTimeout(5000)
})
test.skip("Frames", async({page})=>{
  await page.goto("hhttps://ui.vision/demo/webtest/frames/")
  
  //total frames
  const allFrames=await page.frames()
  console.log("Number of frames:", allFrames.length)

  //approach 1: using name or url
  //const var=await page.frame('name')
  const frame1= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
  await frame1.fill("[name='mytext1']", 'Hello');

  //appraoch 2 - using frame locator
  const inputbox=await page.frameLocator("frame[src'frame_1.html']").locator("[name='mytext1]")
  inputbox.fill('Hello')
})

test.skip("Inner Frames", async({page})=>{
  await page.goto("https://ui.vision/demo/webtest/frames/")
  
  //total frames
  const allFrames=await page.frames()
  console.log("Number of frames:", allFrames.length)

  //approach 1: using name or url
  //const var=await page.frame('name')
  const frame3= await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
  frame3.locator("input[name='mytext3']").fill("welcome");
  
  //nested frame
  const childFrames=await frame3.childFrames()
  childFrames[0].locator("//div[@id='i6']/div[3]/div").check()
  await page.waitForTimeout(5000)

  
})
test.skip("Handling Table", async({page})=>{
  await page.goto("https://testautomationpractice.blogspot.com/")
  
  //total number of rows and columns
  const table=await page.locator('#productTable')
  const columns=await table.locator('thead tr th')
  console.log('Number of columns', await columns.count())
  //expect(await columns.count()).toBe(4)
  
  const rows=await table.locator('tbody tr')
  console.log('Number of rows:', await rows.count())
  //expect(await rows.count()).toBe(5)
  
  //select checkbox for product 4

 /* const matchedRow= rows.filter({
    has: page.locator('td'),
    hasText: 'Product 4'
  })
    matchedRow.locator('input').check()
 x
   
   
    await selectProduct(rows,page,'Product 1')
    await selectProduct(rows,page,'product 2')
    await selectProduct(rows,page,'Product 5')
    await page.waitForTimeout(5000)
     */
    //print all product details using loop
   /* for(let i=0;i<await rows.count();i++){
      const row=rows.nth(i);
      const tds=row.locator('td')

      for(let j=0;j<await tds.count()-1;j++){
        console.log(await tds.nth(j).textContent())
      }
    }*/
     
    // read data from all the pages in the table

    const pages=await page.locator('.pagination li a')
    console.log('Number of page in the table:', await pages.count())

    for(let p=0;p<await pages.count();p++)
    {
      if(p>0){
        await pages.nth(p).click()
      }

      
      for(let i=0;i<await rows.count();i++)
        {
          const row=rows.nth(i)
          const tds=row.locator('td')

          for(let j=0;j<await tds.count()-1;j++)
          {
            console.log(await tds.nth(j).textContent())
          }
        }
    }
})

test.skip("Date Picker",async ({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")
  
 //await page.fill('#datepicker', '03/15/2024')
 const year="2024"
 const month="March"
 const date="20"
 await page.click('#datepicker')

 while(true){
  const currentYear=await page.locator('.ui-datepicker-year').textContent()
  const currentMonth=await page.locator('.ui-datepicker-month').textContent()
  
   if(currentYear==year && currentMonth==month){
    break;
   }
   await page.locator("//span[text()='Prev']").click()
}
 
/*const dates=await page.$$(".ui-state-default")
for(const dt of dates)
{
  if(await dt.textContent()==date)
  {
    await dt.click();
    break;
  }
}
  */
 await page.click(`//a[@class='ui-state-default'][text()='${date}']`)
 await page.waitForTimeout(5000)

})
 
test.skip("Mouse Hover",async ({page})=>{
 await page.goto("https://demo.webocreation.com/")
  
  const desktops=await page.locator("//a[text()='Desktops']")
  const macbook=await page.locator("//a[text()='Mac (1)']")

  

  await desktops.hover()
  await macbook.hover()
  })

test.skip("Mouse Right Click",async ({page})=>{
 await page.goto("https://swisnl.github.io/jQuery-contextMenu/demo.html")

 const button=await page.locator('//span[text()="right click me"]')



 //right click action
 await page.click({button: 'right'});
 
 await page.waitForTimeout(5000)
  
  })

test.skip("Mouse Double Click",async ({page})=>{
 await page.goto("https://testautomationpractice.blogspot.com/")

 const btnCopy=await page.locator('//button[text()="Copy Text"]')

 //double click
 await btnCopy.dblclick()
  const f2=await page.locator('#field2')
 await expect(f2).toHaveValue('Hello World!')

 
 await page.waitForTimeout(5000)
  
  })
  
 test.skip("Mouse Ddrag and drop",async ({page})=>{
 await page.goto("https://codepen.io/franzcisco/pen/zQwXQy")

 const student1 = await page.locator("//div[@id='dhtmlgoodies_listOfItems']//li[text()='Student C']")
 const student2 = await page.locator("//*[@id='box2']")

 //Approach 1
 /*await student1.hover()
 await page.mouse.down()

 await student2.hover()
 await page.mouse.up() */
//Approach 2

await student1.dragTo(student2)
 
 await page.waitForTimeout(5000)
  
  })

test.skip("Keyboard actions",async ({page})=>{
 await page.goto("https://gotranscript.com/text-compare")

 //await page.locator('name="text1"').fill("welcome to automation")
 
 await page.type('[name="text1"]','Welcome to automation')
 
 //ctrl +A
 await page.keyboard.press('Shift+A')

 //ctrl+C
 await page.keyboard.press('Shift+C')

 
 //tab
 await page.keyboard.down('Tab')
 await page.keyboard.up('Tab')

 //ctrl+v
 await page.keyboard.press('Shift+V')
 await page.waitForTimeout(5000)
  
  })
test.skip("Single file",async ({page})=>{
 await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")

 //await page.locator('name="text1"').fill("welcome to automation")
  await page.waitForSelector('.mqfihd-upload')
  await page.locator('.mqfihd-upload').setInputFiles('tests/uploadFiles/testfile1.pdf')
 
 
 await page.waitForTimeout(5000)
  
  })

test.skip('Multiple file',async ({page})=>{
 await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")

 //await page.locator('name="text1"').fill("welcome to automation")
  //await page.waitForSelector('.mqfihd-upload')
  await page.locator('#filesToupload')
    .setInputFiles(['tests/uploadFiles/testfile1.pdf',
        'tests/uploadFiles/testfile2.pdf'])
 
 
 await page.waitForTimeout(5000)

  expect(page.locator('#fileList li:nth-child(1)')).toHaveText('testfile1.pdf')
  expect(page.locator('#fileList li:nth-child(2)')).toHaveText('testfile2.pdf')
 
  //removing files
  await page.locator('#filesToupload')
    .setInputFiles([])
   await page.waitForTimeout(5000)
   expect (page.locator('#fileList li:nth-child(1)')).toHaveText('No Files Selected') 
  })


    
  test.skip('Home page test',async({page})=>{
    
   
    await page.goto('https://demoblaze.com/')
    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('text@123')
    await page.locator('//button[normalize-space()="Log in"]')
    //Home Page
     const products=await page.$$('.hrefch')
     expect(products).toHaveLength(9)
    //Logout
    

  })

  
  /*test.skip(async ({page})=>{
    
    await page.locator('#logout2').click()
  })*/

  test.describe.skip('Group1',()=>{
     test('test 1',async({page})=>{
      console.log('this is test 1......................')
     })

     test('test 2',async({page})=>{
      console.log('this is test 2.........................')
     })
    })
 
  test.skip("Add product to cart test",async({page})=>{
    
     await page.goto('https://demoblaze.com/')
    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('text@123')
    await page.locator('//button[normalize-space()="Log in"]')
    
    //Add product to cart
    await page.locator('//a[normalize-space()="Samsung galaxy s6"]').click()
    await page.locator('//a[normalize-space()="Add to cart"]').click(

      page.on('dalog',async dialog=>{
        expect(dialog.message()).toContain('Product added.')
      })
    )
    
    //Logout
    await page.locator('#logout2').click()

  })

  test.skip('Page Screenshot',async({page})=>{
     await page.goto('https://demo.webocreation.com/')
     await page.screenshot({path:'tests/screenshots/'+Date.now()+'HomePage.png'})

    })
test.skip('Full Page Screenshot',async({page})=>{
     await page.goto('https://demo.webocreation.com/')
     await page.screenshot({path:'tests/screenshots/'+Date.now()+'FullPage.png',fullPage:true})

    })

test.skip('Element Screenshot',async({page})=>{
     await page.goto('https://demo.webocreation.com/')
     await page.locator('//*[@id="content"]/div[3]/div[1]/div/div[2]/div/h4/a').screenshot({path:'tests/screenshots/'+Date.now()+'Macbook.png',fullPage:true})

    })

test.skip('playwright config Screenshot',async({page})=>{
      await page.goto('https://demoblaze.com/')
    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('text@123')
    await page.locator('//button[normalize-space()="Log in"]').click

  })

  test.skip('playwright config video',async({page})=>{
      await page.goto('https://demoblaze.com/')
    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('text@123')
    await page.locator('//button[normalize-space()="Log in"]').click
    //await page.locator('#logout2').click()

    //await expect(page.locator('#logout2')).toBeVisible()
  })

  test.skip('Tracing',async({page})=>{
      await page.goto('https://demoblaze.com/')
    //Login
    await page.locator('#login2').click()
    await page.locator('#loginusername').fill('pavanol')
    await page.locator('#loginpassword').fill('text@123')
    await page.locator('//button[normalize-space()="Log in"]').click
  //  await page.locator('#logout2').click()

    //await expect(page.locator('#logout2')).toBeVisible()
  })

test.skip('test1@sanity',async({page})=>{
    console.log("this is test1.....")

    //await expect(page.locator('#logout2')).toBeVisible()
  })
  test.skip('test2@sanity',async({page})=>{
    console.log("this is test2.....")

    //await expect(page.locator('#logout2')).toBeVisible()
  })
  
  test.skip('test3@reg',async({page})=>{
    console.log("this is test3.....")

    //await expect(page.locator('#logout2')).toBeVisible()
  })
  test.skip('test4@samity@regression',async({page})=>{
    console.log("this is test4.....")

    //await expect(page.locator('#logout2')).toBeVisible()
  })

  //fixme
  test.skip('test4',async({page})=>{
    test.fixme()
    console.log("this is test4.....")

    //await expect(page.locator('#logout2')).toBeVisible()
  })

  test.skip('test5',async({page,browserName})=>{
    
    console.log("this is test4.....")
    if(browserName=='firefox'){
      test.fail()
    }
   
    //await expect(page.locator('#logout2')).toBeVisible()
  })

  test.skip('test6',async({page,browserName})=>{
    test.slow()
    test.setTimeout(5000);
    console.log("this is test4.....")
    await page.goto("https://www.demoblaze.com/")
   
    //await expect(page.locator('#logout2')).toBeVisible()
  })

  test.skip('Handle pages/windows',async({page,browserName})=>{
    const browser=await chromium.launch()
    const context=await browser.newContext()
    
    const page1 = await context.newPage()
    const page2=await context.newPage()

    const allPages=context.pages()
    console.log("no of pages created:", allPages.length)
  
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page1).toHaveTitle("OrangeHRM")

    await page2.goto("https://orangehrm.com")
    await expect(page2).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")

  })
   test.skip('allure report 2',async({page})=>{
    
    await page.goto("https://orangehrm.com")
    await expect(page).toHaveTitle("OrangeHRM: All in One HR Software for Businesses | OrangeHRM")
  })

  test.skip('allure repsots 4',async({page})=>{
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await expect(page).toHaveTitle("OrangeHRM")

  })

  test('Get users', async ({request})=>{
     const response=await request.get('https://reqres.in/api/users?page=2')
      console.log(await response.json())
      expect(response.status()).toBe(200)
    }
  )

   test('Create users', async ({request})=>{
    const response=await request.post('https://reqres.in/api/users',
      {
        data:{
          "name":"kumar",
          "job":"trainer"
        },
        headers:{
          "Accept":"application/json"
        }
      }
    )
    //console.log(await response.json())
    expect(response.status()).toBe(403)

    var res=await response.json()
    var userid=res.id
  })
  

   test('Update users', async ({request})=>{
    var userid;
    const response=await request.post('https://reqres.in/api/users'+userid,
      {
        data:{
          "name":"kumar",
          "job":"engineers"
        },
        headers:{
          "Accept":"application/json"
        }
      }
    )
   // console.log(await response.json())
    expect(response.status()).toBe(403)

  
  }
  )

   test.only('Deelet users', async ({request})=>{
    var userid;
    const response =await request.delete('https://reqres.in/api/users'+userid)
    expect(response.status()).toBe(403)
  } 
  )
    test.skip('testpomtest',async({page})=>{
//Login
const login=new LoginPage(page);
await login.gotoLoginPage();
await login.login('pavanol','test@123')
//await page.waitForTimeout(3000)

//Home

const home =new HomePage(page)
await home.addProductToCart("Nexus 6")
//await page.waitForTimeout(3000)
await home.gotoCart()


//Cart
const cart=new CartPage(page)
const status = await cart.checkProductInCart("Nexus 6")
expect(status).toBe(true);

})