import orderBy from 'lodash/orderBy';
import isEqual from 'lodash/isEqual';
import { useEffect, useCallback, useState } from 'react';
// @mui
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
// redux
// import { useDispatch } from 'src/redux/store';
// import { getProducts } from 'src/redux/slices/product';
// types
import { IProduct, IProductFilters, IProductFilterValue } from 'src/types/product';
// utils
// import axios, { API_ENDPOINTS } from 'src/utils/axios';
// hooks
import { useBoolean } from 'src/hooks/use-boolean';
// routes
// import { paths } from 'src/routes/paths';
// routes
import {
  PRODUCT_SORT_OPTIONS,
  PRODUCT_COLOR_OPTIONS,
  PRODUCT_GENDER_OPTIONS,
  PRODUCT_RATING_OPTIONS,
  PRODUCT_CATEGORY_OPTIONS,
} from 'src/_mock';
// components
import EmptyContent from 'src/components/empty-content';
// import { useSettingsContext } from 'src/components/settings';
//
import { useProduct } from '../hooks';
import { CartIcon } from '../_common';
import ProductList from '../product-list';
import ProductSort from '../product-sort';
import ProductSearch from '../product-search';
import ProductFilters from '../product-filters';
import ProductFiltersResult from '../product-filters-result';
import { filter, deburr, chunk } from 'lodash';
import { useProductStore } from 'src/zustand/product';
import { Box, Fab, IconButton } from '@mui/material';
import {
  Carousel,
  useCarousel,
  CarouselThumb,
  CarouselThumbs,
  CarouselArrowNumberButtons,
} from 'src/components/carousel';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

function useInitial() {
  // const dispatch = useDispatch();
  const { getProducts } = useProductStore();

  const getProductsCallback = useCallback(() => {
    getProducts(1);
  }, []);

  useEffect(() => {
    getProductsCallback();
  }, [getProductsCallback]);

  return null;
}

// ----------------------------------------------------------------------

const defaultFilters = {
  gender: [],
  colors: [],
  rating: '',
  category: 'all',
  priceRange: [0, 100000],
};

// ----------------------------------------------------------------------

export default function ProductShopView() {
  useInitial();

  // const settings = useSettingsContext();

  const { products, checkout, productsStatus } = useProduct();
  console.log(checkout, 's');

  const openFilters = useBoolean();

  const [sortBy, setSortBy] = useState('featured');

  const [search, setSearch] = useState<{ query: string; results: IProduct[] }>({
    query: '',
    results: [],
  });

  const [filters, setFilters] = useState(defaultFilters);

  const handleFilters = useCallback((name: string, value: IProductFilterValue) => {
    setFilters((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }, []);

  const dataFiltered = applyFilter({
    inputData: products,
    filters,
    sortBy,
  });

  const canReset = !isEqual(defaultFilters, filters);

  const notFound = !dataFiltered.length && canReset;

  const handleSortBy = useCallback((newValue: string) => {
    setSortBy(newValue);
  }, []);

  const handleSearch = useCallback(
    (inputValue: string) => {
      setSearch((prev) => ({ ...prev, query: inputValue }));

      if (!inputValue) {
        setSearch((prev) => ({ ...prev, results: [] }));
        return;
      }

      // normalize (remove accents, lowercase)
      const query = deburr(inputValue.toLowerCase().trim());

      const results = filter(dataFiltered, (product) =>
        deburr(product.productName.toLowerCase()).includes(query)
      );

      setSearch((prev) => ({ ...prev, results }));
      // try {
      //     setSearch((prevState) => ({
      //         ...prevState,
      //         query: inputValue
      //     }));
      //     if (inputValue) {
      //         const response = await axios.get(API_ENDPOINTS.product.search, {
      //             params: {
      //                 query: inputValue
      //             }
      //         });
      //         setSearch((prevState) => ({
      //             ...prevState,
      //             results: response.data.results
      //         }));
      //     }
      // } catch (error) {
      //     console.error(error);
      // }
    },
    [dataFiltered]
  );

  const handleResetFilters = useCallback(() => {
    setFilters(defaultFilters);
  }, []);

  const renderFilters = (
    <Stack
      spacing={3}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-end', sm: 'center' }}
      direction={{ xs: 'column', sm: 'row' }}
    >
      <ProductSearch
        search={search}
        onSearch={handleSearch}
        hrefItem={(id: string) => `/product/${id}`}
      />

      <Stack direction="row" spacing={1} flexShrink={0}>
        <ProductFilters
          open={openFilters.value}
          onOpen={openFilters.onTrue}
          onClose={openFilters.onFalse}
          //
          filters={filters}
          onFilters={handleFilters}
          //
          canReset={canReset}
          onResetFilters={handleResetFilters}
          //
          colorOptions={PRODUCT_COLOR_OPTIONS}
          ratingOptions={PRODUCT_RATING_OPTIONS}
          genderOptions={PRODUCT_GENDER_OPTIONS}
          categoryOptions={['all', ...PRODUCT_CATEGORY_OPTIONS]}
        />

        <ProductSort sort={sortBy} onSort={handleSortBy} sortOptions={PRODUCT_SORT_OPTIONS} />
      </Stack>
    </Stack>
  );

  const renderResults = (
    <ProductFiltersResult
      filters={filters}
      onFilters={handleFilters}
      //
      canReset={canReset}
      onResetFilters={handleResetFilters}
      //
      results={dataFiltered.length}
    />
  );

  const renderNotFound = <EmptyContent filled title="No Data" sx={{ py: 10 }} />;
  const carousel = useCarousel({ loop: true, slideSpacing: '20px' }, [
    Autoplay({ playOnInit: false, delay: 2000 }),
  ]);
  console.log(productsStatus);

  return (
    <Container
      maxWidth="xl"
      sx={{
        display: 'flex',
        flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'column',
      }}
      className="bg"
    >
      {(notFound || productsStatus.empty) && renderNotFound}
      <Box flex={1} />

      <Box
        sx={{
          bgcolor: 'white',
          minHeight: '1216px',
          display: 'flex',
          flex: 1,
          justifyContent: 'space-between',
          flexDirection: 'column',
        }}
        borderRadius={4}
        p={4}
      >
        <Box flex={1}>
          <Carousel carousel={carousel} sx={{ borderRadius: 2 }} slotProps={{}}>
            {chunk(dataFiltered, 12).map((products, index) => (
              <ProductList products={products} loading={productsStatus.loading} key={index} />
            ))}
          </Carousel>
        </Box>

        <Stack direction={'row'} justifyContent={'space-around'} mt={4}>
          <IconButton color="primary" onClick={carousel.arrows.onClickPrev}>
            <Iconify icon={'teenyicons:double-caret-left-circle-solid'} width={100} height={100} />
          </IconButton>

          <IconButton color="primary" size="large" onClick={carousel.arrows.onClickNext}>
            <Iconify icon={'teenyicons:double-caret-right-circle-solid'} width={100} height={100} />
          </IconButton>
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center', // center vertical
          justifyContent: 'center', // center horizontal
        }}
      >
        <Image src="/logo/logo_CREASIA.png" sx={{ width: 600 }} />
      </Box>
    </Container>
  );
}

// ----------------------------------------------------------------------

function applyFilter({
  inputData,
  filters,
  sortBy,
}: {
  inputData: IProduct[];
  filters: IProductFilters;
  sortBy: string;
}) {
  // const { gender, category, colors, priceRange, rating } = filters;
  const { gender, category, colors, priceRange, rating } = filters;

  const min = priceRange[0];

  const max = priceRange[1];

  // SORT BY
  if (sortBy === 'featured') {
    inputData = orderBy(inputData, ['totalSold'], ['desc']);
  }

  if (sortBy === 'newest') {
    inputData = orderBy(inputData, ['createdAt'], ['desc']);
  }

  if (sortBy === 'priceDesc') {
    inputData = orderBy(inputData, ['price'], ['desc']);
  }

  if (sortBy === 'priceAsc') {
    inputData = orderBy(inputData, ['price'], ['asc']);
  }

  // FILTERS
  // if (gender.length) {
  //     inputData = inputData.filter((product) => gender.includes(product.gender));
  // }

  // if (category !== 'all') {
  //     inputData = inputData.filter((product) => product.category === category);
  // }

  // if (colors.length) {
  //     inputData = inputData.filter((product) => product.colors.some((color) => colors.includes(color)));
  // }

  if (min !== 0 || max !== 100000) {
    inputData = inputData.filter(
      (product) => Number(product.price) >= min && Number(product.price) <= max
    );
  }

  // if (rating) {
  //     inputData = inputData.filter((product) => {
  //         const convertRating = (value: string) => {
  //             if (value === 'up4Star') return 4;
  //             if (value === 'up3Star') return 3;
  //             if (value === 'up2Star') return 2;
  //             return 1;
  //         };
  //         return product.totalRatings > convertRating(rating);
  //     });
  // }

  return inputData;
}
