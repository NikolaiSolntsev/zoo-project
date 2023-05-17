const React = require('react');
const Layout = require('./Layout');
// может все таки return

module.exports = function ChangeTarif({ title, tarifes }) {
  return (
    <Layout title={title}>
      <div className='changeTarifGeneral'>
        {tarifes.map((tarif) => (
          <div>
            <h2>{tarif}</h2>
            <form className={`formChangeTarif${tarif.id} formChangeTarif`} data-id={`${tarif.id}`}>
              <label htmlFor="description">
                Изменить описание тарифа:
                <input
                  type="text"
                  name="description"
                  id="description"
                  value={tarif.tarif_description}
                />
              </label>
              <label htmlFor="price">
                Изменить цену тарифа:
                <input
                  type="number"
                  name="price"
                  id="price"
                  value={tarif.price}
                />
              </label>
              <button className={`changeTarif${tarif.id}`} type="submit">
                Изменить
              </button>
            </form>
          </div>
        ))}
      </div>
    </Layout>
  );
};
