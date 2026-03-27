// EXERCICE API POKEMON AVEC UN HOOK PERSONNALISE USEPOKEMON APPEL DU FICHIER AVEC FETCH INCLUANT LES ERREURS ET LE LOADING EN CAS DE CHARGEMENT
import { useState } from "react";
import "./App.css";
import usePokemon from "./hooks/usePokemon";

// const SearchInput = () => {
//   const ref = useRef(null);

//   return (
//     <div>
//       <input type="text" placeholder="Recherche..." ref={ref} />
//       <button id="bouton" onClick={() => ref.current?.focus()}>
//         FOCUS
//       </button>
//     </div>
//   );
// };

function App() {
  // const [count, setCount] = useState(0);
  const [text, setText] = useState();

  const pokemon = usePokemon(text);

  return (
    <>
      <section id="center">
        <div>
          <h2>PARTIE EXERCICE DE CONNEXION A L API POKEMON</h2>
        </div>
        <div>
          <input
            type="text"
            id="text"
            onChange={(e) => setText(e.target.value)}
          />
          <div>{text}</div>
          <div>{pokemon.error ? "il y a une erreur" : ""}</div>
          <div>{pokemon.loading ? "Chargement..." : ""}</div>

          <div>{pokemon?.resultat.name}</div>
          <img src={pokemon?.resultat.sprites?.front_default} />
        </div>
      </section>
      {/* <section>
        <SearchInput />
        <LoginForm />
      </section> */}
    </>
  );
}

export default App;
