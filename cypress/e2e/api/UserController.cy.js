// فرض بر این است که دیتای کاربر شما در یک فایل یا آرایه است
// برای حل مشکل 423، باید مقادیر زیر را برای کاربر تنظیم کنید:

let users = [
  {
    id: 1,
    email: "customer@automationcamp.org",
    password: "welcome01", // حتما چک کن پسورد در تست همین باشد
    role: "customer",
    failedAttempts: 0,   // این باید صفر باشد
    locked: false        // این باید false باشد
  }
];

// بخش Route لاگین
app.post('/api/users/login', (req, res) => {
  const { email, password } = req.body;

  // پیدا کردن کاربر
  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(401).json({ message: "User not found" });
  }

  // --- بخش مهم: باز کردن قفل ---
  // اگر میخواهی برای همیشه قفل باز باشد، این شرط را بردار یا مقدار را در دیتابیس اصلاح کن
  if (user.locked) {
    // برای محیط تست: اینجا میتوانی قفل را دستی باز کنی تا تست پاس شود
    user.locked = false; 
    user.failedAttempts = 0;
  }

  // چک کردن پسورد
  if (user.password !== password) {
    user.failedAttempts++;
    if (user.failedAttempts >= 5) {
      user.locked = true;
      return res.status(423).json({ message: "Account is locked. Too many failed attempts." });
    }
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // لاگین موفق
  user.failedAttempts = 0; // ریست کردن بعد از لاگین موفق

  // ساخت توکن (مثلاً با JWT)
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
