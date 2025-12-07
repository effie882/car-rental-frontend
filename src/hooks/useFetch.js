import { useEffect, useState } from "react";
import { get } from "../api";

export default function useFetch(url) {
  const [data, setData] = useState(null);

  async function load() {
    const res = await get(url);
    setData(res);
  }

  useEffect(() => {
    load();
  }, [url]);

  return [data, load];
}
