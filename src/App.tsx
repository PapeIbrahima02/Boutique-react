import { Entete } from "./components/Entete";
import { CarteProduit } from "./components/CarteProduit";
import { catalogue } from "./catalogue";
import { Catalogue } from "./components/Catalogue";

function App() {
  return(
    <>
      <Entete nombreArticle={0} />;
      <Catalogue produits={catalogue} />
    </>
  );
}

export default App;