const { test } = require('@japa/runner')
const supertest = require('supertest')

const BASE_URL = 'http://localhost:3333'

test.group('Public API Tests (All Access)', () => {
  
  // Test Case 12: Get Weather (Public Access)
  test('should get weather data without authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .get('/api/weather?city=Jakarta')
      .expect(200)

    assert.isTrue(response.body.success)
    assert.exists(response.body.data)
  })

  // Test Case 13: Get Wikipedia Article Summary (Public Access)
  test('should get wikipedia article summary without authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .get('/wikipedia/summary?title=Machine Learning')
      .expect(200)

    assert.isTrue(response.body.success)
    assert.exists(response.body.data.title)
    assert.exists(response.body.data.extract)
  })

  // Test Case 14: Search Wikipedia Articles (Public Access)
  test('should search wikipedia articles without authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .get('/wikipedia/search?query=artificial intelligence')
      .expect(200)

    assert.isTrue(response.body.success)
    assert.isArray(response.body.data)
  })


})