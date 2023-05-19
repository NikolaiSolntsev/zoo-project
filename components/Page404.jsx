const React = require('react');
const Layout = require('./Layout')

module.exports = function Page404({title}){
    return(
        <Layout title={title}>
            {/* <h1>Page 404</h1> */}
            {/* <h1>Извините, такой страницы не существует!</h1> */}
            <img width={1200} className="imgPage404" src='https://texterra.ru/upload/medialibrary/a5d/q9uwm8kmtg9z7cq1lolt0ubylta0hzwk/26.webp' />
        </Layout>
    );
  }