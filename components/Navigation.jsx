const React = require('react');

function Navigation({ user }) {
  return (
    <ul className="nav justify-content-end">
      {user ? (
        <>
          <li className="nav-item">
            <a className="nav-link disabled">Привет, {user.login}!</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/admin">
              Главная
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/animals/change">
              Изменение животных
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/tarif/change">
              Изменение тарифов
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/login/logout">
              Выйти
            </a>
          </li>
        </>
      ) : (
        <>
          <li className="nav-item">
            <a className="nav-link" href="/">
              Главная
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/animals">
              Животные
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/tarifs">
              Тарифы
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="/login">
              Вoйти
            </a>
          </li>
        </>
      )}
    </ul>
  );
}

module.exports = Navigation;
