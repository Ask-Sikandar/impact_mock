import request from 'supertest';
import { defineFeature, loadFeature } from 'jest-cucumber';
import app from '../../src/app';

const feature = loadFeature('tests/features/auth_forgot_password.feature');

defineFeature(feature, (test) => {
  test('Requesting password reset', ({ given, when, then }) => {
    let email = '';
    let response: request.Response;

    given(/^I have an email "([^"]+)"$/, (e) => {
      email = e;
    });

    when('I send a forgot password request', async () => {
      response = await request(app).post('/api/auth/forgot-password').send({ email });
    });

    then('I receive a 200 response with a reset token', () => {
      expect(response.status).toBe(200);
      expect(typeof response.body.resetToken).toBe('string');
      expect(response.body.resetToken.length).toBeGreaterThan(10);
    });
  });
});


