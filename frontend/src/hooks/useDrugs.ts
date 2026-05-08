import { useEffect, useState } from "react";
import drugService from "../services/drugService";
import { Drug } from "../types/Drug";

export const useDrugs = (page = 0, size = 10) => {
  const [drugs, setDrugs] = useState([]);
  const [loadingDrugs, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDrugs = async () => {
      try {
        setLoading(true);
        const result = await drugService.getAllDrugs(page, size);
        setDrugs(result);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Failed to fetch drugs");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDrugs();
  }, [page]);

  return { drugs, loadingDrugs, error };
};
