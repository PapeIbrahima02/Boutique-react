type EnteteProps = {
    nombreArticle: number;
}

export function Entete({nombreArticle}: EnteteProps) {
    return(
        <header className="entete">
            <h1>Mini-boutique</h1>
            <p>Panier : {nombreArticle} article(s)</p>
        </header>
    );
}