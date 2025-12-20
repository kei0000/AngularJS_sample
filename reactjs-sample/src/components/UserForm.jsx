import { useState } from 'react';

function UserForm() {
  const [user, setUser] = useState({
    name: '',
    score: '',
    adult: false,
    phone: '',
    color: 'red',
    memo: '',
    email: '',
    url: '',
  });

  const [errors, setErrors] = useState({});

  const validateName = (name) => {
    if (!name) return 'Required!';
    if (name.length < 5) return 'Too short!';
    if (name.length > 20) return 'Too long!';
    return '';
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) return 'Not Valid Email!';
    return '';
  };

  const validateUrl = (url) => {
    try {
      if (url) new URL(url);
      return '';
    } catch {
      return 'Not Valid URL!';
    }
  };

  const handleChange = (field, value) => {
    setUser({ ...user, [field]: value });

    // Real-time validation
    const newErrors = { ...errors };
    if (field === 'name') newErrors.name = validateName(value);
    if (field === 'email') newErrors.email = validateEmail(value);
    if (field === 'url') newErrors.url = validateUrl(value);
    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`name & score: ${user.name}/${user.score}`);
  };

  return (
    <div className="section">
      <h3>Form Validation / Realtime Jsonize</h3>
      <form onSubmit={handleSubmit} id="myForm">
        <p>
          Name:
          <input
            type="text"
            name="name"
            value={user.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </p>

        <p>
          Score:
          <input
            type="number"
            name="score"
            value={user.score}
            onChange={(e) => handleChange('score', e.target.value)}
          />
        </p>

        <p>
          Age(Adult):
          <input
            type="checkbox"
            checked={user.adult}
            onChange={(e) => handleChange('adult', e.target.checked)}
          />
        </p>

        <p>
          Phone:
          <label>
            <input
              type="radio"
              name="phone"
              value="iPhone"
              checked={user.phone === 'iPhone'}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
            iPhone
          </label>
          <label>
            <input
              type="radio"
              name="phone"
              value="Android"
              checked={user.phone === 'Android'}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
            Android
          </label>
        </p>

        <p>
          Color:
          <select
            value={user.color}
            onChange={(e) => handleChange('color', e.target.value)}
          >
            <option value="red">red</option>
            <option value="blue">blue</option>
            <option value="green">green</option>
          </select>
        </p>

        <p>
          Memo:
          <textarea
            value={user.memo}
            onChange={(e) => handleChange('memo', e.target.value)}
            maxLength="140"
          />
          {140 - user.memo.length}
        </p>

        <p>
          Email:
          <input
            type="email"
            name="email"
            value={user.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </p>

        <p>
          URL:
          <input
            type="url"
            name="url"
            value={user.url}
            onChange={(e) => handleChange('url', e.target.value)}
          />
          {errors.url && <span className="error">{errors.url}</span>}
        </p>

        <pre>{JSON.stringify(user, null, 2)}</pre>
      </form>
    </div>
  );
}

export default UserForm;
