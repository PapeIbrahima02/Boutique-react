import { useState } from "react";
import { Entete } from "./components/Entete";
// import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import type { LignePanier, Produit } from "./types";
import { ajouterAuPanier } from "./panier";
import { nombreArticles } from "./panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);

  function aujouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit))
  }

  return(
    <>
      <Entete nombreArticle={nombreArticles(panier)} />;
      <main className="page">
        <section>
          <Catalogue produits={catalogue} onAjouter={aujouter}/>
        </section>
        <aside className="panier">
          <h2>Mon panier</h2>
        </aside>
      </main>
    </>
  );
}

export default App;