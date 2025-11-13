import React from 'react';
import Header from '../Header/Header';
import LatestProducts from '../LatestProducts/LatestProducts';
import Footer from '../Footer/Footer';


const LatestProductsPromise = fetch ('https://cargo-connect-server.vercel.app/exports')
.then(res=>res.json());



const Home = () => {
    return (
        <div>
            <Header></Header>
            <LatestProducts LatestProductsPromise={LatestProductsPromise}></LatestProducts>
            <Footer></Footer>
        </div>
    );
};

export default Home;