const React = require('react');
const Layout = require('./Layout');
// может все таки return

module.exports = function ChangeTarif({ title, tarifes=[], user }) {
  return (
    <Layout title={title} user={user}>
      <div className='changeTarifGeneral'>
        {tarifes.map((tarif) => (
          <div key={tarif.id}>
            <h3 className={`tarifDescription${tarif.id}`}>{tarif.tarifDescription}</h3>
            <form method="PUT" action='/api/admin/tarifs'className={`formChangeTarif${tarif.id} formChangeTarif`} data-id={`${tarif.id}`}>
              {/* <p>Описание тарифа:</p>
              <p className={`tarifDescription${tarif.id}`}>
                {`${tarif.tarifDescription}`}
              </p> */}
              <label htmlFor="description">
                Изменить описание тарифа:  
                <input
                  type="text"
                  name="tarifDescription"
                  id="description"
                  value={tarif.tarifDescription}
                />
              </label>
              <h3>Цена тарифа: </h3>
              <p className={`price${tarif.id}`}>
                {`${tarif.price}`}
              </p>
              <label htmlFor="price">
                Изменить цену тарифа:  
                <input
                  type="text"
                  name="price"
                  id="price"
                  value={tarif.price}
                />
              </label>
              <button className={`changeTarif${tarif.id}`} type="submit" data-id={`${tarif.id}`}>
                Изменить
              </button>
            </form>
          </div>
        ))}
      </div>
    </Layout>
  );
};
