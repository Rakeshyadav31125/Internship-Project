const { v4: uuidv4 } = require('uuid');
const { managers } = require('../data/store');

function registerManager(req, res) {
  const { name, email, password, securityQuestion, securityAnswer } = req.body;

  if (!name || !email || !password || !securityQuestion || !securityAnswer) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const emailExists = managers.some((m) => m.email.toLowerCase() === email.toLowerCase());
  if (emailExists) {
    return res.status(409).json({ error: 'Email is already registered' });
  }

  const newManager = {
    id: uuidv4(),
    name,
    email,
    password, 
    securityQuestion,
    securityAnswer: securityAnswer.trim(),
  };

  managers.push(newManager);

  const { password: _, securityAnswer: __, ...managerData } = newManager;
  res.status(201).json({ manager: managerData });
}

function loginManager(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const manager = managers.find(
    (m) => m.email.toLowerCase() === email.toLowerCase() && m.password === password
  );

  if (!manager) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }

  const { password: _, securityAnswer: __, ...managerData } = manager;
  res.json({ manager: managerData });
}

function forgotPassword(req, res) {
  const { email, securityQuestion, securityAnswer, newPassword } = req.body;

  if (!email || !securityQuestion || !securityAnswer || !newPassword) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const manager = managers.find((m) => m.email.toLowerCase() === email.toLowerCase());

  if (!manager) {
    return res.status(404).json({ error: 'Manager account not found' });
  }

  if (
    manager.securityQuestion !== securityQuestion ||
    manager.securityAnswer.toLowerCase() !== securityAnswer.trim().toLowerCase()
  ) {
    return res.status(400).json({ error: 'Security question or answer is incorrect' });
  }

  manager.password = newPassword;
  res.json({ message: 'Password reset successfully' });
}

module.exports = {
  registerManager,
  loginManager,
  forgotPassword,
};
