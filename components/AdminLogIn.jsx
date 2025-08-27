const React = require('react');
const Layout = require('./Layout');

module.exports = function AdminLogIn({ title }) {
  console.log(title);
  return (
    <Layout title={title}>
      <div className="form-container">
        <form
          method="POST"
          action="/api/logIn"
          className="formLogIn"
          id="login-form">
          <div className="mb-3 col-sm-5 col-form-label input-div">
            <input
              name="login"
              placeholder="Введите login"
              id="login"
              required
              className="form-control"
              aria-describedby="emailHelp"
            />
          </div>
          <div className="mb-3 col-sm-5 col-form-label input-div">
            <input type='password'
              name="password"
              placeholder="Введите password"
              id="password"
              required
              className="form-control"
            />
          </div>
          <button className="buttonLogIn btn btn-primary" type="submit">
            Войти
          </button>
          <h3 className="mistakeLogIn"> </h3>
        </form>
      </div>
    </Layout>
  );
};
