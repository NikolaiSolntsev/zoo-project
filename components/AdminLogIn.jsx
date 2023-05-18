const React = require('react');
const Layout = require('./Layout');

module.exports = function AdminLogIn({ title }) {
  console.log(title);
  return (
    <Layout title={title}>
      <div>
        <form method="POST" action="/api/logIn" className="formLogIn">
          <label htmlFor="login">
            <input
              name="login"
              placeholder="Введите login"
              id="login"
              required
            />
          </label>
          <label htmlFor="password">
            <input
              name="password"
              placeholder="Введите password"
              id="password"
              type="password"
              required
            />
          </label>
          <button className="buttonLogIn" type="submit">
            Войти
          </button>
          <h3 className="mistakeLogIn">  </h3>
        </form>
      </div>
    </Layout>
  );
};
