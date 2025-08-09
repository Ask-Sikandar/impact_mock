import request from 'supertest';
import { defineFeature, loadFeature } from 'jest-cucumber';
import app from '../../src/app';

const feature = loadFeature('tests/features/auth_signup.feature');

defineFeature(feature, (test) => {
  test('Successful signup', ({ given, when, then }) => {
    let email = '';
    let password = '';
    let response: request.Response;

    given(/^I have a unique email "([^"]+)" and password "([^"]+)"$/, (e, p) => {
      email = e;
      password = p;
    });

    when('I send a signup request', async () => {
      response = await request(app)
        .post('/api/auth/signup')
        .send({ email, password });
    });

    then(/^I receive a 201 response with message "([^"]+)"$/, (message) => {
      expect(response.status).toBe(201);
      expect(response.body).toEqual({ message });
    });
  });
});


