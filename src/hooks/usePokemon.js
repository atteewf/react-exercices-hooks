import { useEffect, useState } from "react";

const usePokemon = (pokemonName) => {
  const [resultat, setResultat] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    const timer = setTimeout(() => {
      if (!pokemonName) {
        setResultat("");
        return;
      }

      const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}/`;
      setLoading(true);
      fetch(url)
        .then((results) => results.json())
        .then((data) => {
          if (!isCancelled) setResultat(data);
          setError(false);
        })
        .catch((erreur) => {
          console.error(erreur);
          setResultat("");
          setError(true);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 1000);
    return () => {
      clearTimeout(timer);
      isCancelled = true;
    };
  }, [pokemonName]);

  return { resultat, error, loading };
};

export default usePokemon;
