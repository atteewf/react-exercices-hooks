import { useEffect, useState, useRef } from "react";

const usePokemon = (pokemonName) => {
  const [resultat, setResultat] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const cache = useRef({});

  useEffect(() => {
    let isCancelled = false;

    const timer = setTimeout(() => {
      if (!pokemonName) {
        setResultat("");
        return;
      }
      if (cache.current[pokemonName]) {
        console.log("cache hit!!!");
        setResultat(cache.current[pokemonName]);
        return;
      }

      const url = `https://pokeapi.co/api/v2/pokemon/${pokemonName}/`;
      setLoading(true);
      fetch(url)
        .then((results) => {
          if (!results.ok) {
            throw new Error(`Pokemon not found: ${pokemonName}`);
          }
          return results.json();
        })
        .then((data) => {
          if (!isCancelled) setResultat(data);
          cache.current[pokemonName] = data;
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
