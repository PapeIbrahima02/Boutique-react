import {formatPrix} from "../outils";
import type {Produit} from "../types";

type carteProduitProps = {
    produit: Produit;
}

export function CarteProduit({produit}: carteProduitProps) {
    const epuise = produit.stock === 0;

    return(
        <article className="carte">
            <h3>{produit.nom}</h3>
            <p className="prix">{formatPrix(produit.prix)}</p>
            <button type="button" disabled = {epuise}>
                {epuise ? "épuisé" : "Ajouter au panier"}
            </button>
        </article>
    );
}