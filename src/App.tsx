import { useState } from "react";
import { Entete } from "./components/Entete";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import type { LignePanier, Produit } from "./types";
import { ajouterAuPanier, retirerDuPanier } from "./panier";
import { nombreArticles } from "./panier";
import { Panier } from "./components/Panier";

function App() {
  const [panier, setPanier] = useState<LignePanier[]>([]);
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("toutes");

  function aujouter(produit: Produit): void {
    setPanier(ajouterAuPanier(panier, produit))
  };

  function retirer(idProduit: number): void {
    setPanier(retirerDuPanier(panier, idProduit))
  };

  const texte = recherche.trim().toLocaleLowerCase();
  const produitsAffiches = catalogue.filter((p) => {
    const bonneCategotie = categorie === "toutes" || p.categorie === categorie;
    const bonNom = p.nom.toLocaleLowerCase().includes(texte);
    return bonneCategotie && bonNom;
  })

  return(
    <>
      <Entete nombreArticle={nombreArticles(panier)} />;
      <main className="page">
        <section>
          <div className="filtres">
            <input 
              type="search" placeholder="Rechercher un produit" value={recherche} 
              onChange={(evenment) => setRecherche(evenment.target.value)}
            />
            <select name="" id="" value={categorie} onChange={(evenment) => setCategorie(evenment.target.value)}>
              <option value="toutes">Toutes les catégories</option>
              <option value="vetements">Vêtements</option>
              <option value="chaussures">Chaussures</option>
              <option value="accessoires">Accessoires</option>
              <option value="maison">Maison</option>
            </select>
          </div>
          <Catalogue produits={produitsAffiches} onAjouter={aujouter} />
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