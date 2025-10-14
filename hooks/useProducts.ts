import { supabaseBrowser } from "@/libs/supabase";
import { ProductType } from "@/types/product";
import { useCallback, useEffect, useState } from "react";

const ITEMS_PER_PAGE = 10;

export function useProducts(search: string, page: number) {
  const supabase = supabaseBrowser();
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      const from = page * ITEMS_PER_PAGE;
      const to = from + ITEMS_PER_PAGE - 1;

      let query = supabase
        .from("products")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .range(from, to);

      if (search.trim() !== "") {
        query = query.or(`name.ilike.%${search}%`);
      }

      const { data, count, error } = await query;

      if (error) throw error;
      setProducts(data || []);
      setTotalCount(count || 0);
    } catch (err) {
      console.error("Error loading products:", err);
    } finally {
      setLoading(false);
    }
  }, [page, search, supabase]);

  // Load data when search/page changes
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Listen for realtime changes
  useEffect(() => {
    const channel = supabase
      .channel("products-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "products" },
        (payload) => {
          console.log("Realtime event:", payload.eventType);

          // Optimistically update local list
          if (payload.eventType === "INSERT") {
            setProducts((prev) => [payload.new as ProductType, ...prev]);
          } else if (payload.eventType === "UPDATE") {
            setProducts((prev) =>
              prev.map((p) =>
                p.id === payload.new.id ? (payload.new as ProductType) : p
              )
            );
          } else if (payload.eventType === "DELETE") {
            setProducts((prev) => prev.filter((p) => p.id !== payload.old.id));
          }

          // Reload from server to keep pagination & counts consistent
          loadProducts();
        }
      )
      .subscribe((status) => {
        console.log("Channel status:", status);
      });

    // Optional: revalidate if network reconnects or app resumes
    const visibilityHandler = () => {
      if (document.visibilityState === "visible") loadProducts();
    };
    window.addEventListener("visibilitychange", visibilityHandler);

    return () => {
      window.removeEventListener("visibilitychange", visibilityHandler);
      supabase.removeChannel(channel);
    };
  }, [supabase, loadProducts]);

  return { products, loading, totalCount, ITEMS_PER_PAGE };
}
