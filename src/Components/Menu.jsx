
function Menu(){
    return(
    
     <section className="menu-section">
      <h2 className="menu-title">Notre Menu</h2>
        <div className="menu-grid">
          <div className="menu-card">
            <h3>Beignet soufflé</h3>
            <p className="price">Prix:100FCFA</p>
            <img src="./OIP.jpg" alt="beignet souffle"/>
            <button>Selectionner</button>
          </div>

          <div className="menu-card">
            <h3>Chips de plantains</h3>
            <p className="price">Prix:100FCFA</p>
            <img src="./OIP.webp" alt="Chips de plantains" />
            <button>Selectionner</button>
          </div>

          <div className="menu-card">
            <h3>Caramels maison</h3>
            <p className="price">Prix: 50FCFA</p>
            <img src="./download.webp" alt="Caramels" />
            <button>Selectionner</button>
          </div>

          <div className="menu-card">
            <h3>arachides</h3>
            <p className="price">Prix: 50FCFA</p>
            <img src="./arachides.webp" alt="arachides" />
            <button>Selectionner</button>
          </div>
          

        </div>
        <h2 className="menu-title">Nos Boissons</h2>
        <div className="menu-grid">
            <div className="menu-card">
                <h3>Jus d'oseille</h3>
                <p className="price">Prix:100FCFA</p>
                <img src="./jus d'oseille.webp" />
                <button>Selectionner</button>
            </div>
            <div className="menu-card">
                <h3>Tino</h3>
                <p className="price">Prix:150FCFA</p>
                <img src="./tino.webp" />
                <button>Selectionner</button>
            </div>

            <div className="menu-card">
                <h3>Tampico</h3>
                <p className="price">Prix:100FCFA</p>
                <img src="./tampico.webp" />
                <button>Selectionner</button>
            </div>


        </div>
     </section>
        

       
       
    );
}
export default Menu;