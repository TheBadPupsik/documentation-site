import MainPage from './y/MainPage/MainPage';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Products from './y/Products/Products';
import products from './data/products.json';
import ProductPage from './y/Products/ProductsPage';

function loader({ params }) {
    const product = products.find(e => String(e.id) === params.productId);
    return product;
}

const router = createBrowserRouter([
    {
        path: '/',
        element: <MainPage />,
        children: [
            {
                path: 'products',
                element: <Products />,
            },
            {
                path: 'products/:productId',
                element: <ProductPage />,
                loader: loader,
            },
        ],
    },
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;