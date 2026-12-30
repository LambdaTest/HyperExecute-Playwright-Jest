jest.setTimeout(40 * 1000)

describe('Sample ToDo app', () => {
  beforeAll(async () => {
    await page.goto('https://www.testmuai.com/selenium-playground/todo-app/', { waitUntil: 'networkidle' })
  })

  it('adds the HyperExecute Blog item', async () => {
    try {
      await page.fill('#sampletodotext', 'HyperExecute Blog')
      await page.click('#addbutton')
      await page.waitForSelector('text=6 of 6 tasks remaining')
      expect((await page.textContent('li.todo-item:last-child')).trim()).toBe('HyperExecute Blog')
      await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({action: 'setTestStatus', arguments: {status: 'passed', remark: 'Item added'}})}`)
    } catch (error) {
      await page.evaluate(_ => {}, `lambdatest_action: ${JSON.stringify({action: 'setTestStatus', arguments: {status: 'failed', remark: error.message}})}`)
      throw error
    }
  })
})
