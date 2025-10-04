import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {

 // await page.route('https://conduit.productionready.io/api/tags', route => {
    await page.route('*/**/api/tags', route => {
    const tags = {
    "tags": [
        "automation",
        "playwright",

    ]
  }

    route.fulfill({
     // contentType: 'application/json',
      body: JSON.stringify(tags),
    });
  });


    // Code to run before each test
  await page.goto('https://demo.realworld.show/#/')
}
);

test('has title', async ({ page }) => {


//https://api.realworld.io/api/articles?limit=10&offset=0
    await page.route('*/**/api/articles*', async route => {

      const response = await route.fetch();
      const responseBody = await response.json();

      responseBody.articles[0].title = "This is a MOCK title";
      responseBody.articles[0].body = "This is a MOCK body";
      console.log("requestBody", responseBody)
      route.fulfill({
        response,
        body: JSON.stringify(responseBody),
      });

    })
    await page.getByText('Global Feed').click();


  // Expect a title "to contain" a substring.
  //await expect(page.locator('.navbar-brand')).toHaveText('conduit');
    console.log("FIREST ARTICLE:|", await page.locator('app-article-list h1').first().textContent(), "|")

  await expect(page.locator('app-article-list h1').first()).toContainText('This is a MOCK title')
});

test('delete article', async ({ page, request }) => {

  const response = await request.post('https://api.realworld.io/api/users/login', {
    data: {
              "user": {
                "email": "pawel@test.com",
                "password": "pawel"
              }
            } 
    });

  const responseBody = await response.json();
  console.log("LOGIN RESP:", responseBody);
  const accesToken = responseBody.user.token;

  const articleResponse = await request.post('https://api.realworld.io/api/articles', {
    data: {
  "article": {
    "title": "a",
    "description": "b",
    "body": "c",
    "tagList": [
      "t",
      "52"
    ]
  },
  headers : {
    'Authorization': `Token ${accesToken}`
  }
}
    });

  const articleResponseBody = await articleResponse.json();
  console.log("ARTICLE RESP:", articleResponseBody);
  const slug = articleResponseBody.article.slug;

  await page.goto('https://demo.realworld.show/#/');
}

  
);