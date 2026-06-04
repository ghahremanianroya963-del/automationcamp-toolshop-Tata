

let users = [
  {
    id: 1,
    email: "customer@automationcamp.org",
    password: "welcome01", 
    role: "customer",
    failedAttempts: 0,   
    locked: false        
  }
];

app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  
  if (user.locked) {
    user.locked = false; 
    user.failedAttempts = 0;
  }

  if (user.password !== password) {
    user.failedAttempts++;
    if (user.failedAttempts >= 5) {
      user.locked = true;
      return res.status(423).json({ message: "Account is locked. Too many failed attempts." });
    }
    return res.status(401).json({ message: "Invalid credentials" });
  }

  user.failedAttempts = 0; 

  const token = "mock_access_token_" + Math.random().toString(36).substr(2);

  res.status(200).json({
    access_token: token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role
    }
  });
});
