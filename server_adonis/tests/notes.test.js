const { test } = require('@japa/runner')
const supertest = require('supertest')

const BASE_URL = 'http://localhost:3333'

test.group('Notes Tests', () => {
  let authToken = ''
  let noteId = ''

  // Setup: Login to get auth token
  test('setup: login user', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/login')
      .send({
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(200)

    authToken = response.body.data.token
    assert.exists(authToken)
  })

  // Test Case 6: Create Note (Restricted Access)
  test('should create a new note with authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/notes')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Test Note',
        content: 'This is a test note content',
        category: 'personal'
      })
      .expect(201)

    assert.isTrue(response.body.success)
    assert.exists(response.body.data._id)
    noteId = response.body.data._id
  })

  // Test Case 7: Get All Notes (Restricted Access)
  test('should get all user notes with authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .get('/notes')
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200)

    assert.isTrue(response.body.success)
    assert.isArray(response.body.data)
  })

  // Test Case 8: Update Note (Restricted Access)
  test('should update note with authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .put(`/notes/${noteId}`)
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        title: 'Updated Test Note',
        content: 'Updated content',
        category: 'work'
      })
      .expect(200)

    assert.isTrue(response.body.success)
  })

  // Test Case 9: Delete Note (Restricted Access)
  test('should delete note with authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .delete(`/notes/${noteId}`)
      .set('Authorization', `Bearer ${authToken}`)
      .expect(200)

    assert.isTrue(response.body.success)
  })

  // Test Case 10: Fail to Create Note without Authentication
  test('should fail to create note without authentication', async ({ assert }) => {
    const response = await supertest(BASE_URL)
      .post('/notes')
      .send({
        title: 'Unauthorized Note',
        content: 'This should fail'
      })
      .expect(401)

    assert.isFalse(response.body.success)
  })
})