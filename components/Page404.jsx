const React = require('react');
const Layout = require('./Layout')

module.exports = function Page404({title}){
    return(
        <Layout title={title}>
            <h1>Page 404</h1>
            <h1>Извините, такой страницы не существует!</h1>
        </Layout>
    );
  }