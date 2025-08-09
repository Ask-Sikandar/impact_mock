// This is a mock implementation that issues a fake reset token

export async function requestPasswordReset(
  email: string
): Promise<{ message: string; resetToken: string }> {
  const resetToken = Buffer.from(`${email}:${Date.now()}`).toString('base64url');
  return { message: 'password reset email sent (mock)', resetToken };
}


