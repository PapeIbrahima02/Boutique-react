import { useState } from "react";
import { Entete } from "./components/Entete";
// import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import type { LignePanier, Produit } from "./types";
import { ajouterAuPanier, retirerDuPanier } from "./panier";
import { nombreArticles } from "./panier";
import { Panier } from "./components/Panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function aujouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit))
  };

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit))
  };

  return(
    <>
      <Entete nombreArticle={nombreArticles(panier)} />;
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={aujouter} />
        </section>
        {/* <aside className="panier">
          <h2>Mon panier</h2>
        </aside> */}

        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;