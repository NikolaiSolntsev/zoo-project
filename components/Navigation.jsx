const React = require('react');

function Navigation({ mainPage, user }) {
  return (
    <ul className="nav justify-content-end">
      {mainPage ? (
        <> </>
      ) : (
        <li className="nav-item">
          <a className="nav-link" href="/">
            На главную
          </a>
        </li>
      )}
    </ul>
  );
}

module.exports = Navigation;
