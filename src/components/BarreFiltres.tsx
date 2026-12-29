
type BarreFiltresProps = {
    recherche: string,
    categorie: string,
    onRechercheChange: (recherche: string) => void,
    onCategorieChange: (categorie: string) => void
}

export function BarreFiltres({ recherche, categorie, onRechercheChange, onCategorieChange }: BarreFiltresProps) {
    return (
        <div className="filtres">
            <input
                type="search" placeholder="Rechercher un produit" value={recherche}
                onChange={(evenment) => onRechercheChange(evenment.target.value)}
            />
            <select name="" id="" value={categorie} onChange={(evenment) => onCategorieChange(evenment.target.value)}>
                <option value="toutes">Toutes les catégories</option>
                <option value="vetements">Vêtements</option>
                <option value="chaussures">Chaussures</option>
                <option value="accessoires">Accessoires</option>
                <option value="maison">Maison</option>
            </select>
        </div>
    );
}