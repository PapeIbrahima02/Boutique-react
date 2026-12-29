import { useState } from "react";
import { Entete } from "./components/Entete";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";
import type { LignePanier, Produit } from "./types";
import { ajouterAuPanier, retirerDuPanier } from "./panier";
import { nombreArticles } from "./panier";
import { Panier } from "./components/Panier";
import { BarreFiltres } from "./components/BarreFiltres";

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
          <BarreFiltres 
            recherche={recherche}
            categorie={categorie}
            onRechercheChange={setRecherche}
            onCategorieChange={setCategorie}
          />
          <Catalogue produits={produitsAffiches} onAjouter={aujouter} />
        </section>
        
        <Panier lignes={panier} onRetirer={retirer} />
      </main>
    </>
  );
}

export default App;