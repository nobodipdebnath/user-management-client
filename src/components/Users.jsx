import React, { use, useState } from "react";

const Users = ({ userPromise }) => {
  const initialUsers = use(userPromise);
  const [users, setUsers] = useState(initialUsers)
  console.log(users);

  const handelAddUser = e => {
    e.preventDefault();
    const email = e.target.email.value;
    const name = e.target.name.value;
    const user = {name, email};
    console.log(user);

    // Create user in the server 
    fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
            'content-type' : 'application/json'
        },
        body: JSON.stringify(user)
    })
    .then(res => res.json())
    .then(data => {
        console.log(data)
        const newUsers = [...users, data];
        setUsers(newUsers);
        e.target.reset();
    });
  }

  return (
    <div>
        <form onSubmit={handelAddUser}>
            <input type="text" name="name" />
            <br />
            <input type="email" name="email" id="" />
            <br />
            <input type="submit" value='Add User'/>
        </form>

      <div>
        {users.map((user) => (
          <p key={user.id}>
            {" "}
            {user.name} <br /> {user.email}
          </p>
        ))}
      </div>
    </div>
  );
};

export default Users;
