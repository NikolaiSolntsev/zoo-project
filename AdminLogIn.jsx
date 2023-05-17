const React = require('react');
//добавить импорт лейаута, title

module.exports = function AdminLogIn(){
    return(
        <Layout title={title}>
            <div>
                <form>
                    <label htmlFor="login">
                        <input name="login" placeholder="Введите login" id="login" required />
                    </label>
                    <label htmlFor="password">
                        <input name="password" placeholder="Введите password" id="password" required />
                    </label>
                </form>
            </div>
        </Layout>
    );
}