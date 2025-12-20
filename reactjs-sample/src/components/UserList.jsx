import { useState } from 'react';

function UserList() {
  const [users, setUsers] = useState([
    { name: "taguchi", score: 8.44 },
    { name: "yoshida", score: 11.66 },
    { name: "tanaka", score: 13.55 },
    { name: "kaneko", score: 14.33 },
    { name: "matsui", score: 17.88 },
  ]);

  const [query, setQuery] = useState('');

  const sortedUsers = [...users].sort((a, b) => a.score - b.score);
  const topUsers = sortedUsers.slice(0, 5);
  const filteredUsers = sortedUsers.filter(user =>
    user.name.toLowerCase().includes(query.toLowerCase())
  );

  const incrementScore = (index) => {
    const newUsers = [...users];
    const userIndex = users.findIndex(u => u === topUsers[index]);
    newUsers[userIndex].score++;
    setUsers(newUsers);
  };

  const decrementScore = (index) => {
    const newUsers = [...users];
    const userIndex = users.findIndex(u => u === topUsers[index]);
    newUsers[userIndex].score--;
    setUsers(newUsers);
  };

  return (
    <div className="section" id="list">
      <h3>List / Realtime Filtering</h3>
      <p>{users.length} users</p>
      
      <div>
        <strong>No.: name: point</strong>
        <ul>
          {sortedUsers.map((user, index) => (
            <li key={index} className={index % 2 === 0 ? 'even' : 'odd'}>
              {index + 1}: {user.name} : {user.score}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <strong>Top 5 Users (with controls)</strong>
        <ul>
          {topUsers.map((user, index) => (
            <li key={index}>
              {user.name.toUpperCase()} {user.score.toFixed(1)}
              <button onClick={() => incrementScore(index)}>+1</button>
              <button onClick={() => decrementScore(index)}>-1</button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <label>
          Realtime name filtering:{' '}
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by name"
          />
        </label>
        <ul>
          {filteredUsers.map((user, index) => (
            <li key={index}>
              {user.name.toUpperCase()} {user.score.toFixed(1)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default UserList;
