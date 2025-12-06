const { test } = require('@japa/runner')
const supertest = require('supertest')

const BASE_URL = 'http://localhost:3333'

test.group('Authentication Tests', () => {
  let authToken = ''
  let userId = ''

  // Test Case 1: Register User
  test('should register a new user successfully', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(201)

    assert.isTrue(response.body.success)
    assert.equal(response.body.message, 'User registered successfully')
    assert.exists(response.body.data.token)
    assert.exists(response.body.data.user.id)
    
    authToken = response.body.data.token
    userId = response.body.data.user.id
  })

  // Test Case 2: Login User
  test('should login user successfully', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(200)

    assert.isTrue(response.body.success)
    assert.equal(response.body.message, 'Login successful')
    assert.exists(response.body.data.token)
  })

  // Test Case 3: Login with Invalid Credentials
  test('should fail login with invalid credentials', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/login')
      .send({
        email: 'test@example.com',
        password: 'wrongpassword'
      })
      .expect(400)

    assert.isFalse(response.body.success)
    assert.equal(response.body.message, 'Invalid email or password')
  })

  // Test Case 4: Register with Existing Email
  test('should fail register with existing email', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/register')
      .send({
        name: 'Another User',
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(400)

    assert.isFalse(response.body.success)
    assert.equal(response.body.message, 'Email already exists')
  })

  // Test Case 5: Access Protected Route without Token
  test('should fail to access protected route without token', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .get('/notes')
      .expect(401)

    assert.isFalse(response.body.success)
  })
})