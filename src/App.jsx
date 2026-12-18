
import { Switch, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import Header from './layout/Header';
import PageContent from './layout/PageContent';
import Footer from './layout/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ScrollToTop from './components/ScrollToTop';
import ContactPage from './pages/ContactPage';
import TeamPage from './pages/TeamPage';
import AboutPage from './pages/AboutPage';
import SignupPage from './pages/SignupPage';
import { ToastContainer } from 'react-toastify';
import LoginPage from './pages/LoginPage';
import { verifyToken } from './store/actions/clientActions';
import { fetchCategoriesIfNeeded } from './store/actions/productActions';


function App() {

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(verifyToken());
    dispatch(fetchCategoriesIfNeeded());
  }, [dispatch]);

  return (
    <div className='flex flex-col min-h-screen'>
      
        <ScrollToTop />
        <Header />
        <PageContent>
          <Switch>
            <Route exact path="/" component={HomePage} />
            <Route path="/shop/:gender?/:categoryName?/:categoryId?" component={ShopPage} />
            <Route path="/product/:id" component={ProductDetailPage}/>
            <Route path="/contact" component={ContactPage}/>
            <Route path="/team" component={TeamPage}/>
            <Route path="/about" component={AboutPage}/>
            <Route path="/signup" component={SignupPage}/>
            <Route path="/login" component={LoginPage}/>
            <Route>
              <div className='flex flex-col items-center gap-6 py-32'>
                <h2 className='text-4xl font-bold text-dark'>404</h2>
                <p className='text-muted'>Aradığın sayfa bulunamadı</p>

              </div>
            </Route>
          </Switch>
        </PageContent>
        <Footer />
        <ToastContainer position='top-right' autoClose={5000}/>
    </div>
  )
}

export default App
