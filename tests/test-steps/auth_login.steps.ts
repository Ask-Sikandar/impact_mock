import request from 'supertest';
import { defineFeature, loadFeature } from 'jest-cucumber';
import app from '../../src/app';

const feature = loadFeature('tests/features/auth_login.feature');

defineFeature(feature, (test) => {
  test('Successful login after signup', ({ given, when, then }) => {
    let email = '';
    let password = '';
    let response: request.Response;

    given(/^I signed up with email "([^"]+)" and password "([^"]+)"$/, async (e, p) => {
      email = e;
      password = p;
      await request(app).post('/api/auth/signup').send({ email, password });
    });

    when('I send a login request with the same credentials', async () => {
      response = await request(app).post('/api/auth/login').send({ email, password });
    });

    then('I receive a 200 response with a JWT token', () => {
      expect(response.status).toBe(200);
      expect(typeof response.body.token).toBe('string');
      expect(response.body.token.length).toBeGreaterThan(10);
    });
  });

  test('Login with unknown user fails', ({ given, when, then }) => {
    let email = '';
    let password = '';
    let response: request.Response;

    given(/^I have credentials email "([^"]+)" and password "([^"]+)"$/, (e, p) => {
      email = e;
      password = p;
    });

    when('I send a login request', async () => {
      response = await request(app).post('/api/auth/login').send({ email, password });
    });

    then(/^I receive a 401 response with error "([^"]+)"$/, (error) => {
      expect(response.status).toBe(401);
      expect(response.body).toEqual({ error });
    });
  });
});


