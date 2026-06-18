import { QUERY_KEYS } from "constants/query";

import { useTransition } from "react";

import productsApi from "apis/products";
import { existsBy } from "neetocist";
import { Toastr } from "neetoui";
import { prop } from "ramda";
import { useQueries, useQuery } from "react-query";
import useCartItemsStore from "stores/useCartItemsStore";

export const useShowProduct = slug =>
  useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, slug],
    queryFn: () => productsApi.show(slug),
  });

export const useFetchProducts = params =>
  useQuery({
    queryKey: [QUERY_KEYS.PRODUCTS, params],
    queryFn: () => productsApi.fetch(params),
    keepPreviousData: true,
    // enabled: !!params.searchTerm,   -> it will make the fetch query only when the search param is there
  });

export const useFetchCartProducts = slugs => {
  const { t } = useTransition();
  const { cartItems, setSelectedQuantity } = useCartItemsStore();

  const response = useQueries(
    slugs.map(slug => ({
      queryKey: [QUERY_KEYS.PRODUCTS, slug],
      queryFn: () => productsApi.show(slug),

      onSuccess: ({ availableQuantity, name }) => {
        if (availableQuantity >= cartItems[slug]) return;
        setSelectedQuantity(slug, availableQuantity);
        if (availableQuantity === 0) {
          Toastr.error(t("error.removedFromCart", { name }), {
            autoClose: 2000,
          });
        }
      },
    }))
  );

  const data = response.map(prop("data")).filter(Boolean);
  const isLoading = existsBy({ isLoading: true }, response);

  return { data, isLoading };
};
