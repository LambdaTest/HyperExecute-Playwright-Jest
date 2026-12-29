jest.setTimeout(40 * 1000)

describe('Sample ToDo app', () => {
  beforeAll(async () => {
    await page.goto('https://www.testmuai.com/selenium-playground/todo-app/', { waitUntil: 'networkidle' })
  })

  it('adds the Lambdatest Blog item', async () => {
    await page.fill('#sampletodotext', 'Lambdatest Blog')
    await page.click('#addbutton')
    await page.waitForSelector('text=6 of 6 tasks remaining')
    expect(await page.textContent('body')).toContain('Lambdatest Blog')
    await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({action: 'setTestStatus', arguments: {status: 'passed', remark: 'Item added'}})}`)
  })
})
